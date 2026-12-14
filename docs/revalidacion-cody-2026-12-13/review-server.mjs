// Servidor temporal de revalidación. No modifica el export ni envía correo.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { Buffer } from 'node:buffer';

const apiOrigin = 'https://js.hcaptcha.com/1/api.js';
const fixture = `(() => {
  const params = new URL(document.currentScript.src).searchParams;
  const scenario = new URLSearchParams(location.search).get('sdk');
  function ready() {
    const widgets = new Map(); let index = 0;
    window.hcaptcha = {
      render(container) {
        const id = 'review-' + index++;
        const state = {token: '', container}; widgets.set(id, state);
        container.innerHTML = '<div data-review-widget><span>SDK simulado</span><button type="button">Simular token válido</button><button type="button">Simular token inválido</button><button type="button">Simular token caducado</button><textarea hidden name="h-captcha-response"></textarea></div>';
        const buttons = container.querySelectorAll('button');
        const field = container.querySelector('textarea');
        const set = token => { state.token = token; field.value = token; };
        buttons[0].onclick = () => set('review-valid-token');
        buttons[1].onclick = () => set('review-invalid-token');
        buttons[2].onclick = () => set('');
        console.info('REVIEW_RENDER ' + id); return id;
      },
      getResponse(id) { return widgets.get(id)?.token || ''; },
      reset(id) {
        const state = widgets.get(id);
        if (state) {state.token = ''; const f = state.container.querySelector('textarea'); if(f) f.value = '';}
        console.info('REVIEW_RESET ' + id);
      }
    };
    console.info('REVIEW_SDK_READY');
    const callback = params.get('onload');
    if(callback && typeof window[callback] === 'function') window[callback]();
  }
  if(scenario === 'late') setTimeout(ready, 350); else ready();
})();`;

const prelude = `(() => {
  const original = window.fetch.bind(window);
  window.fetch = async(input, init) => {
    const url = typeof input === 'string' ? input : input.url;
    if(url !== 'https://api.web3forms.com/submit') return original(input, init);
    const data = init.body; const token = data.get('h-captcha-response');
    const mode = new URLSearchParams(location.search).get('reply') || 'success';
    const event = {method:init.method, fields:[...data.keys()], tokenCount:data.getAll('h-captcha-response').length, tokenKind:token === 'review-valid-token' ? 'test-valid' : token === 'review-invalid-token' ? 'test-invalid' : token ? 'opaque-real-not-sent' : 'missing', honeypot:data.has('botcheck'), mode};
    console.info('REVIEW_POST ' + JSON.stringify(event));
    await original('/__review_event', {method:'POST',body:JSON.stringify(event),headers:{'Content-Type':'application/json'}});
    await new Promise(resolve=>setTimeout(resolve, 1200));
    if(mode === 'network') throw new TypeError('Simulated network failure');
    if(mode === 'json') return new Response('not-json',{status:502});
    const success = mode === 'success' && token === 'review-valid-token';
    return new Response(JSON.stringify({success}), {status:success?200:mode==='rate'?429:400,headers:{'Content-Type':'application/json'}});
  };
})();`;

export async function startReviewServers(repoRoot, mockPort = 48763, realPort = 48764) {
  const outRoot = path.resolve(repoRoot, 'out');
  const headersText = await fs.readFile(path.join(outRoot, '_headers'), 'utf8');
  const headers = Object.fromEntries(headersText.split(/\r?\n/).filter(line=>/^  [\w-]+:/.test(line)).map(line=>{
    const colon=line.indexOf(':'); return [line.slice(0,colon).trim(),line.slice(colon+1).trim()];
  }));
  const events=[];
  const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon','.woff2':'font/woff2','.txt':'text/plain','.xml':'application/xml','.webmanifest':'application/manifest+json'};
  function createServer(mock) {
    return http.createServer(async(req,res)=>{
      const url = new URL(req.url, 'http://127.0.0.1');
      const send=(status,type,body)=>{res.writeHead(status,{...headers,'Content-Type':type});res.end(body);};
      try {
        if(url.pathname==='/__review_event' && req.method==='POST') {
          let body='';for await(const part of req)body+=part;
          events.push(JSON.parse(body));send(200,'text/plain','recorded');return;
        }
        if(url.pathname==='/__review_status') {send(200,'application/json',JSON.stringify(events));return;}
        if(url.pathname==='/__review_preload.js') {send(200,'text/javascript',prelude);return;}
        if(mock && url.pathname==='/__review_hcaptcha.js') {
          if(req.headers.referer?.includes('sdk=blocked'))send(503,'text/javascript','');
          else send(200,'text/javascript',fixture);
          return;
        }
        const relative=url.pathname==='/'?'index.html':decodeURIComponent(url.pathname).slice(1);
        let target=path.resolve(outRoot,relative);
        if(!target.startsWith(outRoot+path.sep)){send(403,'text/plain','Forbidden');return;}
        const stat=await fs.stat(target).catch(()=>null);
        if(!stat?.isFile())target=path.resolve(outRoot,relative+'.html');
        let bytes=await fs.readFile(target);const ext=path.extname(target);
        if(ext==='.html'||ext==='.js'){
          let content=bytes.toString();
          if(mock)content=content.replaceAll(apiOrigin,'/__review_hcaptcha.js');
          if(ext==='.html')content=content.replace('<head>','<head><script src="/__review_preload.js"></script>');
          bytes=Buffer.from(content);
        }
        send(200,mime[ext]||'application/octet-stream',bytes);
      }catch{send(404,'text/plain','Not Found');}
    });
  }
  const mock=createServer(true),real=createServer(false);
  for(const [server,port] of [[mock,mockPort],[real,realPort]])await new Promise((resolve,reject)=>server.once('error',reject).listen(port,'127.0.0.1',resolve));
  return {events,ports:{mock:mockPort,real:realPort},async close(){for(const server of [mock,real]){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}}};
}
