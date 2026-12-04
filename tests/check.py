"""Validate the rendered guide and save viewport evidence to a directory outside the site."""
import argparse
import json
import os
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from build import ROOT, preview

SIZES = [(320,700),(375,812),(390,844),(430,932),(768,1024),(820,1180),(1024,1366),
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
            page.locator('.day-strip').wait_for()
            views=('today','lands','lands/toy-story','stamps','stamps/main-street','gacha','spots','scenes','schedule/2026-12-19','hotel','map','map/land-frozen','catalog','guides','alternatives','checklist','topic/calendar-winter','print','sources')
            for view in views:
                page.evaluate('(v)=>location.hash=v',view)
                page.locator('#main h1').wait_for()
                if view=='lands':
                    assert page.locator('.land-card img').count()==8
                elif view=='lands/toy-story':
                    page.get_by_role('heading',name='토이 스토리 랜드',exact=True).wait_for()
                    assert page.locator('a[href="#stamps/toy-story"]').is_visible()
                elif view=='stamps':
                    page.locator('.stamp-locations').first.wait_for()
                    assert page.locator('.stamp-locations li').count()==16
                elif view=='hotel':
                    page.get_by_role('heading',name='할리우드 호텔 생활 가이드').wait_for()
                    assert '냉온수기' in page.locator('#main').inner_text()
                elif view=='map/land-frozen':
                    frame=page.frame_locator('#park-map')
                    frame.locator('#places option').nth(1).wait_for(state='attached')
                    assert frame.locator('#land').input_value()=='frozen'
                    frame.locator('#layer').select_option('stamp')
                    assert frame.locator('#places option').count()==2
                elif view=='today':
                    assert page.locator('.day-strip a').count()==4
                elif view=='schedule/2026-12-19':
                    page.locator('.schedule-timeline').wait_for()
                    assert '16:45' in page.locator('.schedule-timeline').inner_text()
                    assert page.locator('.schedule-timeline img[src*="scenes/"]').count()>=3
                elif view=='scenes':
                    page.locator('.scene-grid img').first.wait_for(state='attached')
                    assert page.locator('.scene-grid img').count()==sum(len(v['scenes']) for v in vids)
                elif view=='gacha':
                    page.locator('#main').get_by_text('HK$60',exact=False).first.wait_for()
                elif view=='spots':
                    page.locator('.spot-item').first.wait_for()
                    assert page.locator('.spot-item').count()>=8
                elif view=='catalog':
                    page.fill('#place-search','Mystic Manor')
                    assert page.locator('#place-results a.linkrow').count()==1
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
            stats.append({'width':width,'height':height,'views':len(views),'overflow':False,'jsErrors':errors})
            page.close()
        browser.close()
    print(json.dumps(stats,ensure_ascii=False))
    (output/'responsive.json').write_text(json.dumps(stats,indent=2))


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    run(parser.parse_args().output)
