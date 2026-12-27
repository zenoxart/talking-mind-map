// Test connector: one tool that shows a small zoomable map inside the Claude chat.
// Paste this whole file into a Cloudflare Worker. It stores nothing and calls nothing.

const URI = 'ui://mind-map-test/map.html';
const MIME = 'text/html;profile=mcp-app';

const VIEW = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
html,body{margin:0;background:transparent;font:14px system-ui,sans-serif;color:#141413}
@media (prefers-color-scheme:dark){html,body{color:#f5f4ee}}
svg{display:block;width:100%;height:360px;touch-action:none}
line{stroke:#888;stroke-width:1.5}
rect{fill:#c6613f}
text{fill:#fff;text-anchor:middle;dominant-baseline:central}
.bar{display:flex;gap:8px;align-items:center;padding:6px}
button{font:inherit;color:inherit;background:none;border:1px solid #888;border-radius:8px;min-width:44px;height:36px}
#info{font-size:12px;opacity:.7}
</style></head><body>
<svg id="svg" role="img" aria-label="Mind map"><g id="g"></g></svg>
<div class="bar"><button id="out" aria-label="Zoom out">&minus;</button><button id="in" aria-label="Zoom in">+</button><button id="fit">Fit</button><span id="info">Waiting for topics</span></div>
<script>
const $=id=>document.getElementById(id), svg=$('svg'), g=$('g'), NS='http://www.w3.org/2000/svg';
let view={x:0,y:0,k:1};
const paint=()=>g.setAttribute('transform','translate('+view.x+' '+view.y+') scale('+view.k+')');
function fit(){view={x:svg.clientWidth/2,y:svg.clientHeight/2,k:Math.min(1,svg.clientWidth/380)};paint()}
function zoom(f,cx,cy){
  const k=Math.min(6,Math.max(.2,view.k*f)), r=k/view.k;
  view={x:cx-(cx-view.x)*r,y:cy-(cy-view.y)*r,k};paint();
}
const theme=c=>{if(c&&c.theme)document.body.style.color=c.theme==='dark'?'#f5f4ee':'#141413'};
function el(name,attrs,parent){
  const e=document.createElementNS(NS,name);
  for(const a in attrs)e.setAttribute(a,attrs[a]);
  return (parent||g).appendChild(e);
}
function box(x,y,label){
  const t=String(label).slice(0,28), w=t.length*8+20;
  el('rect',{x:x-w/2,y:y-15,width:w,height:30,rx:8});
  el('text',{x,y}).textContent=t;
}
function draw(d){
  if(!d||!Array.isArray(d.topics))return;
  g.textContent='';
  const at=d.topics.map((t,i)=>{const a=i/d.topics.length*2*Math.PI-Math.PI/2;return [Math.cos(a)*130,Math.sin(a)*130,t]});
  at.forEach(p=>el('line',{x1:0,y1:0,x2:p[0],y2:p[1]}));
  at.forEach(p=>box(p[0],p[1],p[2]));
  box(0,0,d.title||'Map');
  $('info').textContent=d.topics.length+' topics. Pinch to zoom.';
  fit();
}
const points=new Map();
const local=e=>{const r=svg.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
svg.addEventListener('pointerdown',e=>{try{svg.setPointerCapture(e.pointerId)}catch(err){}points.set(e.pointerId,local(e))});
svg.addEventListener('pointermove',e=>{
  const old=points.get(e.pointerId);if(!old)return;
  const now=local(e), other=[...points].find(p=>p[0]!==e.pointerId);
  points.set(e.pointerId,now);
  if(!other){view.x+=now.x-old.x;view.y+=now.y-old.y;paint();return}
  const o=other[1], before=Math.hypot(old.x-o.x,old.y-o.y), after=Math.hypot(now.x-o.x,now.y-o.y);
  view.x+=(now.x-old.x)/2;view.y+=(now.y-old.y)/2;
  if(before>0)zoom(after/before,(now.x+o.x)/2,(now.y+o.y)/2);else paint();
});
['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,e=>points.delete(e.pointerId)));
$('in').onclick=()=>zoom(1.3,svg.clientWidth/2,svg.clientHeight/2);
$('out').onclick=()=>zoom(1/1.3,svg.clientWidth/2,svg.clientHeight/2);
$('fit').onclick=fit;

const send=m=>parent.postMessage(Object.assign({jsonrpc:'2.0'},m),'*');
const size=()=>send({method:'ui/notifications/size-changed',params:{width:document.body.scrollWidth,height:document.body.scrollHeight}});
addEventListener('message',e=>{
  if(e.source!==parent)return;
  const m=e.data;if(!m||m.jsonrpc!=='2.0')return;
  if(m.id===1&&m.result){theme(m.result.hostContext);send({method:'ui/notifications/initialized',params:{}});size();return}
  if(m.method==='ui/notifications/host-context-changed')theme(m.params);
  else if(m.method==='ui/notifications/tool-input')draw(m.params.arguments);
  else if(m.method==='ui/notifications/tool-result')draw(m.params.structuredContent);
  else if(m.id!==undefined&&(m.method==='ping'||m.method==='ui/resource-teardown'))send({id:m.id,result:{}});
});
send({id:1,method:'ui/initialize',params:{protocolVersion:'2026-01-26',appInfo:{name:'mind-map-test',version:'0.1.0'},appCapabilities:{availableDisplayModes:['inline']}}});
new ResizeObserver(size).observe(document.body);
fit();
<\/script></body></html>`;

const TOOL = {
  name: 'show_test_map',
  title: 'Show test map',
  description: 'Shows a small zoomable mind map inside the chat. Call it again with the full topic list whenever the person adds or changes a topic.',
  inputSchema: {
    type: 'object',
    properties: {
      title: { type: 'string', description: 'Central topic, a few words' },
      topics: { type: 'array', items: { type: 'string' }, maxItems: 12, description: 'Short topic labels' }
    },
    required: ['title', 'topics']
  },
  annotations: { readOnlyHint: true },
  _meta: { ui: { resourceUri: URI }, 'ui/resourceUri': URI }
};

function handle(method, params) {
  if (method === 'initialize') return {
    protocolVersion: params?.protocolVersion || '2025-06-18',
    capabilities: { tools: {}, resources: {}, extensions: { 'io.modelcontextprotocol/ui': {} } },
    serverInfo: { name: 'mind-map-test', version: '0.1.0' }
  };
  if (method === 'ping') return {};
  if (method === 'tools/list') return { tools: [TOOL] };
  if (method === 'resources/list') return { resources: [{ uri: URI, name: 'map', mimeType: MIME }] };
  if (method === 'resources/templates/list') return { resourceTemplates: [] };
  if (method === 'resources/read' && params?.uri === URI)
    return { contents: [{ uri: URI, mimeType: MIME, text: VIEW, _meta: { ui: { prefersBorder: true } } }] };
  if (method === 'tools/call' && params?.name === TOOL.name) {
    const a = params.arguments || {};
    const data = {
      title: String(a.title || 'Map').slice(0, 60),
      topics: (Array.isArray(a.topics) ? a.topics : []).slice(0, 12).map(t => String(t).slice(0, 60))
    };
    return { content: [{ type: 'text', text: 'Map shown with ' + data.topics.length + ' topics.' }], structuredContent: data };
  }
}

const HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version'
};
const json = body => new Response(JSON.stringify(body), { headers: { ...HEADERS, 'Content-Type': 'application/json' } });

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: HEADERS });
    if (request.method === 'GET' && !(request.headers.get('Accept') || '').includes('text/event-stream'))
      return new Response('Mind map test connector is running.', { headers: HEADERS });
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: HEADERS });
    let msg;
    try { msg = await request.json(); } catch { msg = null; }
    if (!msg || typeof msg.method !== 'string') return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid request' } });
    if (msg.id === undefined) return new Response(null, { status: 202, headers: HEADERS });
    const result = handle(msg.method, msg.params);
    return json(result
      ? { jsonrpc: '2.0', id: msg.id, result }
      : { jsonrpc: '2.0', id: msg.id, error: { code: -32601, message: 'Method not found' } });
  }
};
