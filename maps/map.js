/** Display the self-contained, first-party map and bridge selection to the facility catalogue. */
export async function mountMap(container, options = {}) {
  const frame = document.createElement('iframe');
  const url = new URL('index.html', import.meta.url);
  if (options.route) url.searchParams.set('route', options.route);
  frame.src = url.href;
  frame.title = '홍콩 디즈니랜드 지도와 보행 경로';
  frame.style.cssText = 'display:block;width:100%;height:100%;min-height:360px;border:0';
  let initial, ready = false;
  function send(type, value) {
    frame.contentWindow?.postMessage({type, value}, url.origin);
  }
  function receive(event) {
    if (event.origin !== url.origin || event.source !== frame.contentWindow) return;
    if (event.data?.type === 'hkdl:place') options.onSelect?.(event.data);
    if (event.data?.type === 'hkdl:ready') {
      ready = true;
      if (initial) send(...initial);
    }
  }
  function command(type,value) {
    if (ready) send(type,value); else initial = [type,value];
  }
  window.addEventListener('message', receive);
  container.replaceChildren(frame);
  return {
    destroy() { window.removeEventListener('message', receive); frame.remove(); },
    setRoute(id) { command('hkdl:setRoute',id); },
    select(value) { command('hkdl:select',typeof value === 'string' ? value : value?.name || value?.id); }
  };
}
