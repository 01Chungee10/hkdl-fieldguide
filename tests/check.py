"""Validate the rendered guide and save viewport evidence to a directory outside the site."""
import argparse
import json
import os
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from build import ROOT, preview

SIZES = [(375,812),(390,844),(430,932),(768,1024),(820,1180),(1024,1366),
         (1180,820),(1366,1024),(1440,960)]


def run(output):
    output.mkdir(parents=True, exist_ok=True)
    catalog=json.loads((ROOT/'data/catalog.json').read_text())
    assert len(catalog)==len({p['id'] for p in catalog})
    amenities=json.loads((ROOT/'research/amenities.json').read_text())
    assert len(amenities)==len({p['id'] for p in amenities})
    vids=json.loads((ROOT/'data/videos.json').read_text())
    assert all(s['seconds']>=0 and s['note'] for v in vids for s in v['scenes'])
    routes=json.loads((ROOT/'data/routes.json').read_text())
    maps=json.loads((ROOT/'maps/routes.json').read_text())
    route_ids={r['id'] for r in maps}
    assert all(not r.get('mapRoute') or r['mapRoute'] in route_ids for r in routes)
    stats=[]
    with preview() as addr, sync_playwright() as play:
        browser=play.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None)
        for width,height in SIZES:
            page=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
            errors=[]
            page.on('pageerror', lambda e:errors.append(str(e)))
            page.goto(addr)
            page.locator('#route-choice').wait_for()
            for view in ('today','map','catalog','guides','alternatives','checklist','topic/calendar-winter','print','sources'):
                page.evaluate('(v)=>location.hash=v',view)
                page.locator('#main h1').wait_for()
                if view=='today':
                    page.select_option('#route-choice','east')
                    assert 'Frozen' in page.locator('#route-body').inner_text()
                elif view=='catalog':
                    page.fill('#place-search','Mystic Manor')
                    assert page.locator('#place-results a').count()==1
                    page.fill('#place-search','')
                elif view=='map':
                    frame=page.frame_locator('#park-map')
                    frame.locator('#places option').nth(2).wait_for(state='attached')
                    frame.locator('#layer').select_option('stamp')
                    frame.locator('#plus').click()
                    frame.locator('#places').select_option(index=1)
                    page.locator('#map-info h2').wait_for()
                elif view=='topic/calendar-winter':
                    assert '16:45' in page.locator('#main').inner_text()
                if view in ('today','map','catalog'):
                    page.screenshot(path=str(output/f'{width}-{view}.png'))
                overflow=page.evaluate('document.documentElement.scrollWidth>window.innerWidth+1')
                assert not overflow,(width,view,'horizontal overflow')
            assert not errors,errors
            stats.append({'width':width,'height':height,'views':9,'overflow':False,'jsErrors':errors})
            page.close()
        browser.close()
    print(json.dumps(stats,ensure_ascii=False))
    (output/'responsive.json').write_text(json.dumps(stats,indent=2))


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    run(parser.parse_args().output)
