"""Generate local QR images and A4 guides from the same static site used on Pages."""
import argparse
from contextlib import contextmanager
from functools import partial
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import threading
import fitz
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from playwright.sync_api import sync_playwright
from reportlab.graphics.barcode.qr import QrCodeWidget

ROOT = Path(__file__).resolve().parents[1]
KINDS = ('full', 'pocket', 'maps', 'check')
CORE = ['https://www.hongkongdisneyland.com/guest-services/mobile-app/',
        'https://www.hongkongdisneyland.com/calendars/day/',
        'https://www.hongkongdisneyland.com/maps/']


class QuietFiles(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


@contextmanager
def preview():
    handler = partial(QuietFiles, directory=str(ROOT))
    server = ThreadingHTTPServer(('127.0.0.1', 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f'http://127.0.0.1:{server.server_port}'
    finally:
        server.shutdown()
        server.server_close()


def video_links():
    for video in json.loads((ROOT / 'data/videos.json').read_text()):
        yield video['url']
        parts = urlsplit(video['url'])
        for scene in video['scenes']:
            query = dict(parse_qsl(parts.query))
            query['t'] = f"{scene['seconds']}s"
            yield urlunsplit(parts._replace(query=urlencode(query)))


def qr_files():
    links = sorted(set([*CORE, *video_links()]))
    (ROOT / 'assets/qr').mkdir(exist_ok=True)
    lookup = {}
    for link in links:
        code = QrCodeWidget(link, barLevel='M')
        code.draw()
        matrix = code.qr
        size = matrix.getModuleCount()
        path = ' '.join(f'M{x+4} {y+4}h1v1h-1z' for y in range(size)
                        for x in range(size) if matrix.isDark(y, x))
        filename = 'assets/qr/' + sha256(link.encode()).hexdigest()[:18] + '.svg'
        (ROOT / filename).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size+8} {size+8}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="{path}"/></svg>')
        lookup[link] = filename
    (ROOT / 'data/qr.json').write_text(json.dumps(lookup, ensure_ascii=False, indent=2) + '\n')


def build(private=None, output=None, only=None):
    if private:
        output = Path(output).expanduser().resolve() if output else None
        if output is None or output.is_relative_to(ROOT):
            raise ValueError('가족용 PDF 출력 경로는 공개 저장소 밖이어야 합니다.')
        private = json.loads(Path(private).read_text())
    else:
        output = ROOT / 'pdf'
        qr_files()
    output.mkdir(parents=True, exist_ok=True)
    with preview() as addr, sync_playwright() as play:
        browser = play.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,
                                       args=['--disable-dev-shm-usage'])
        for kind in only or KINDS:
            page = browser.new_page()
            if private:
                page.add_init_script('window.HK_PRIVATE=' + json.dumps(private, ensure_ascii=True))
            page.goto(f'{addr}/print.html?kind={kind}', wait_until='domcontentloaded')
            page.wait_for_function('window.HK_PRINT_READY === true', timeout=90000)
            broken = page.locator('img').evaluate_all('(imgs)=>imgs.filter(i=>!i.naturalWidth).map(i=>i.src)')
            if broken:
                raise RuntimeError(f'{kind}: missing image {broken}')
            page.pdf(path=str(output / (kind + '.pdf')), prefer_css_page_size=True,
                     print_background=True, display_header_footer=False, tagged=True, outline=True)
            if kind == 'full':
                with fitz.open(output / 'full.pdf') as document:
                    numbers = {ln['nameddest']:ln['page']+1 for pg in document for ln in pg.get_links()
                               if ln.get('nameddest') and 'page' in ln}
                if not private:
                    (ROOT / 'data/toc-pages.json').write_text(json.dumps(numbers, indent=2))
                page.evaluate('''(num)=>document.querySelectorAll('.toc a').forEach(a=>{
                  const span=a.querySelector('.toc-page');
                  if(span && num[a.hash.slice(1)])span.textContent=num[a.hash.slice(1)]+'쪽';
                })''', numbers)
                page.pdf(path=str(output / 'full.pdf'), prefer_css_page_size=True, print_background=True,
                         display_header_footer=False, tagged=True, outline=True)
            print(output / (kind + '.pdf'), flush=True)
            page.close()
        browser.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--private', help='가족용 일정 JSON. 반드시 공개 저장소 외부에 보관')
    parser.add_argument('--out', help='가족용 파일의 저장소 외부 출력 폴더')
    parser.add_argument('--only', nargs='+', choices=KINDS)
    args = parser.parse_args()
    build(args.private, args.out, args.only)
