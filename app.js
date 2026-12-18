const themes={"forest":"Enchanted Forest","moonspire":"Moonspire","crimson":"Crimson Keep","neon":"Neon Rain","obsidian":"Obsidian","abyss":"Deep Sea","detective":"Detective","galaxy":"Galaxy","minimalist":"Minimalist"}
const $=s=>document.querySelector(s), el=(t,c)=>Object.assign(document.createElement(t),{className:c||''}), uid=()=>Math.random().toString(36).slice(2)
const icons={
brand:'M12 5C6 -3 1 6 5 10C-2 14 5 24 11 19L12 5M13 5C19 -3 24 6 20 10C27 14 20 24 14 19L13 5M5 10L8 12M20 10L17 12M7 17L12 14M18 17L13 14',
spark:'M10 3Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 3M19 1V8M16 4H22',
down:'M6 9L12 15L18 9',theme:'M12 2A10 10 0 1 0 12 22Q15 22 14 18Q13 15 18 15Q24 15 21 8Q19 2 12 2M7 10h1M11 6h1M16 8h1M6 15h1',
select:'M4 2L20 13L13 14L9 21Z',hand:'M7 13V5a2 2 0 0 1 4 0V11V3a2 2 0 0 1 4 0V11V5a2 2 0 0 1 4 0V12V9a2 2 0 0 1 4 0L22 17Q21 22 16 22H11L2 13Q1 9 7 13',
idea:'M9 17C9 14 5 14 5 9A7 7 0 1 1 19 9C19 14 15 14 15 17ZM10 21H14',
note:'M3 3H21V15L15 21H3ZM15 21V15H21',task:'M20 12V21H3V4H14M8 11L12 15L22 4',
image:'M2 4H22V20H2ZM2 17L9 10L15 16L18 13L22 17M16 8h1',
link:'M10 14L14 10M8 10L5 13A4.3 4.3 0 0 0 11 19L14 16M10 8L13 5A4.3 4.3 0 0 1 19 11L16 14',
connect:'M7 17L17 7M7 19a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0M22 5a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0',
undo:'M4 10H15Q21 10 21 17V19M10 4L4 10L10 16',redo:'M20 10H9Q3 10 3 17V19M14 4L20 10L14 16',
plus:'M4 12H20M12 4V20',minus:'M4 12H20',fit:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15'}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.i))
function landscape(n){
 let c=el('canvas');c.width=720;c.height=460;let g=c.getContext('2d'),r=()=>((n=n*16807%2147483647)/2147483647),night=n===2
 let grad=g.createLinearGradient(0,0,0,410);grad.addColorStop(0,night?'#0a2337':'#738585');grad.addColorStop(.64,night?'#508599':'#f8bb84');grad.addColorStop(1,'#fff0cc');g.fillStyle=grad;g.fillRect(0,0,720,460)
 g.fillStyle='#fff5cd';g.beginPath();g.arc(night?520:208,134,night?40:64,0,7);g.fill()
 for(let i=0;i<6;i++){
 let y=0;g.fillStyle=night?['#47687a','#375969','#2b4b62','#1c3743','#102830','#091721'][i]:['#b88d76','#996f60','#694e47','#443e3c','#2d3030','#151f22'][i]
 for(let x=0;x<720;x++){y=y*.97+r()*6-3;let h=195+42*i+45*Math.sin(x/94+i*3)+y;g.fillRect(x,h,1,460-h)
 if(i>2&&r()<.27){let a=r()**3*(i-2)*34;for(let j=0;j<7;j++){let w=a*(.05+j*.016);g.beginPath();g.moveTo(x,h-a+j*a*.12);g.lineTo(x-w,h-a+(j+3)*a*.12);g.lineTo(x+w,h-a+(j+3)*a*.12);g.fill()}}}
 if(!night&&i===3){g.strokeStyle='#231f20';g.lineWidth=4;for(let j=0;j<6;j++){let y=94+j*43,w=7+j*6;g.strokeRect(485-w,y,w*2,43);g.beginPath();g.moveTo(485-w,y);g.lineTo(485+w,y+43);g.moveTo(485+w,y);g.lineTo(485-w,y+43);g.stroke()}g.fillStyle='#241f21';g.fillRect(483,35,4,65);g.fillRect(457,108,56,6);g.fillStyle='#ff4222';g.fillRect(481,30,8,8)}
 }
 let a=g.getImageData(0,0,720,460);for(let i=0;i<a.data.length;i+=4){let d=r()*33-16;for(let j=0;j<3;j++)a.data[i+j]+=d}g.putImageData(a,0,0);return c.toDataURL('image/jpeg',.91)
}
const art=[null,landscape(1),landscape(2)],colors=['#ffe598','#ffbda9','#bde8ce','#c6c5ff','#acdffa']
function demo(){return {name:'The Lost Signal',theme:'detective',nodes:[
{id:1,type:'image',x:10,y:28,title:'Tower 07 • Black Pine',art:1,angle:-5},
{id:2,type:'note',x:359,y:0,title:'03:17 AM',body:'Same time, three nights in a row. Why?',color:0,angle:3},
{id:3,type:'task',x:722,y:44,title:'Follow the trail',body:'Decode the recording\nLocate the tower\nCheck the night log',done:[true,true,false]},
{id:4,type:'idea',x:319,y:248,title:'The Lost Signal',body:'Who’s broadcasting from a tower that went silent in 1987?',hero:true},
{id:5,type:'note',x:12,y:344,title:'Night log',body:'“I saw a light on the ridge. Then the static stopped.”',color:1,angle:-3},
{id:6,type:'image',x:709,y:324,title:'North ridge, 03:18',art:2,angle:5},
{id:7,type:'link',x:355,y:490,title:'Radio signal archive',body:'https://www.sigidwiki.com/'}],edges:[[1,4],[2,4],[3,4],[4,5],[4,6],[4,7],[1,5],[3,6]]}}
let state=demo(),past=[],future=[],scale=1,X=0,Y=0,mode='select',selected=null,drag=null
try{state=JSON.parse(localStorage.brainboard)||state}catch{}
const world=$('#world'),surface=$('#surface'),items=$('#items'),threads=$('#threads'),menu=$('#menu'),modal=$('#modal'),get=id=>state.nodes.find(n=>n.id===id)
function save(){try{try{localStorage.brainboard=JSON.stringify(state)}catch{localStorage.removeItem('bbVersions');localStorage.brainboard=JSON.stringify(state)}remember();$('#saved').textContent='Saved locally'}catch{$('#saved').textContent='Storage full • export board';alert('Local saving failed. Export your board from the board menu.')} }
function change(fn){past.push(structuredClone(state));if(past.length>50)past.shift();future=[];fn();render();save()}
function travel(from,to){if(!from.length)return;to.push(state);state=from.pop();selected=null;render();save();fit()}
function button(parent,key,label,fn,show=false){let b=el('button');b.title=label;b.setAttribute('aria-label',label);if(key)b.innerHTML=icon(key);if(show)b.append(label);b.onclick=fn;parent.append(b);return b}
function popup(b,rows){menu.className='';menu.replaceChildren();for(let [label,fn] of rows)button(menu,null,label,()=>{menu.hidden=true;fn()},true);menu.hidden=false;let r=b.getBoundingClientRect();menu.style.left=Math.min(innerWidth-menu.offsetWidth-8,r.left)+'px';menu.style.top=Math.min(innerHeight-menu.offsetHeight-8,r.bottom+6)+'px'}
document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target))menu.hidden=true})
function setMode(m,id=null){if(mode==='draw'&&m!=='draw')dock.hidden=true;document.documentElement.classList.toggle('drawing',m==='draw');mode=m;selected=id;surface.style.cursor=(m==='connect'||m==='draw')?'crosshair':m==='hand'?'grab':'default';document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.id===m));highlight()}
function highlight(){for(let a of items.children)a.classList.toggle('selected',a.node.id===selected);let hint=$('#hint');hint.replaceChildren()
if(selected!=null&&mode!=='connect'){for(let [name,fn] of [['Edit',()=>edit(get(selected))],['Connect',()=>setMode('connect',selected)],['Delete',remove]])button(hint,null,name,fn,true)}
else hint.textContent=mode==='draw'?'Hold Space to pan · Undo removes the last stroke':mode==='connect'?(selected==null?'Choose a starting card':'Choose another card to toggle a thread'):'Drag to pan   ·   Scroll to zoom   ·   Double-click to edit'}
function remove(){if(selected==null)return;change(()=>{state.nodes=state.nodes.filter(n=>n.id!==selected);state.edges=state.edges.filter(e=>!e.includes(selected));selected=null})}
function lines(){threads.replaceChildren();for(let e of state.edges){let [a,b]=e.map(id=>get(id)),p=document.createElementNS('http://www.w3.org/2000/svg','path'),x=a.x+a.w/2,y=a.y+a.h/2,u=b.x+b.w/2,v=b.y+b.h/2;p.setAttribute('class','wire');p.setAttribute('d',state.theme==='detective'?'M'+x+' '+y+' Q'+(x+u)/2+' '+((y+v)/2+18)+' '+u+' '+v:'M'+x+' '+y+' C'+(x+u)/2+' '+y+' '+(x+u)/2+' '+v+' '+u+' '+v);p.ondblclick=()=>change(()=>state.edges.splice(state.edges.indexOf(e),1));threads.append(p)}}
function place(a){a.style.left=a.node.x+'px';a.style.top=a.node.y+'px'}
function render(){
 document.body.className=state.theme;stars();document.body.classList.toggle('scenic',!['detective','galaxy','minimalist'].includes(state.theme));$('#theme').innerHTML=icon('theme')+'<span>'+themes[state.theme]+'</span>'+icon('down');$('#board').textContent=state.name;$('#board').insertAdjacentHTML('beforeend',icon('down'))
 ink.replaceChildren();for(let s of state.strokes||[])drawPath(s);items.replaceChildren()
 for(let n of state.nodes){let a=el('article',n.type+(n.hero?' hero':''));a.node=n;place(a);a.style.transform='rotate('+(n.angle||0)+'deg)';items.append(a)
 let add=(t,s)=>{let d=el(t);d.textContent=s||'';a.append(d);return d}
 if(n.type==='image'){let img=add('img');img.src=art[n.art]||n.src;img.style.aspectRatio=n.ratio||'720/460';img.style.objectFit='contain';add('div',n.title)}
 else{
 if(n.type==='note'){a.style.backgroundColor=colors[n.color||0];a.style.setProperty('--paper',colors[n.color||0])}
 else {let tag=add('em');tag.innerHTML=icon(n.type)+(n.hero&&n.id===4?'CASE FILE  /  001':({idea:'IDEA',task:'TASKS',link:'LINK'})[n.type])}
 add('b',n.title)
 if(n.type==='task')n.body.split('\n').forEach((s,i)=>{let l=add('label',s),box=el('input');box.type='checkbox';box.checked=n.done[i];box.onchange=()=>change(()=>n.done[i]=box.checked);l.prepend(box)})
 else if(n.type==='link'){let l=add('a',new URL(n.body).hostname+' ↗');l.href=n.body;l.target='_blank';l.rel='noopener noreferrer'}
 else if(n.body)add('p',n.body)}
 let pin=add('div');pin.className='pin';pin.title='Connect to another card';n.w=a.offsetWidth;n.h=a.offsetHeight
 }
 undo.disabled=!past.length;redo.disabled=!future.length;lines();highlight();
}
const mobile=()=>innerWidth<=800
function stars(){
 const c=$('#stars')
 c.width=innerWidth;c.height=innerHeight
 if(state.theme!=='galaxy')return
 const g=c.getContext('2d')
 for(let i=0;i<900;i++){
  g.fillStyle='rgba(255,255,255,'+Math.random()+')'
  g.fillRect(Math.random()*c.width,Math.random()*c.height,i%5?1:2,2)
 }
}
function view(){surface.style.setProperty('--grid-size',26*scale+'px '+26*scale+'px');surface.style.setProperty('--grid-origin',X+'px '+Y+'px');world.style.transform='translate('+X+'px,'+Y+'px) scale('+scale+')';percent.textContent=Math.round(scale*100)+'%'}
function zoom(f,x=innerWidth/2,y=innerHeight/2){let s=Math.max(.05,Math.min(4,scale*f));X=x-(x-X)*s/scale;Y=y-(y-Y)*s/scale;scale=s;view()}
function fit(nodes=state.nodes){
 if(nodes===state.nodes&&state.strokes?.length){
  nodes=nodes.slice()
  for(let s of state.strokes){
   let x=Infinity,y=Infinity,r=-Infinity,b=-Infinity
   for(let pair of s.d.slice(1).split('L')){let [u,v]=pair.split(' ').map(Number);x=Math.min(x,u);y=Math.min(y,v);r=Math.max(r,u);b=Math.max(b,v)}
   nodes.push({x:x-s.width,y:y-s.width,w:r-x+2*s.width,h:b-y+2*s.width})
  }
 }
 if(!nodes.length){scale=1;X=innerWidth/2;Y=innerHeight/2;view();return}
 let lo=Math.min(...nodes.map(n=>n.x)),top=Math.min(...nodes.map(n=>n.y)),w=Math.max(...nodes.map(n=>n.x+n.w))-lo,h=Math.max(...nodes.map(n=>n.y+n.h))-top
 scale=Math.min(1.22,(innerWidth-(mobile()?32:165))/w,(innerHeight-(mobile()?230:205))/h);scale=Math.max(.03,scale);X=(innerWidth+(mobile()?0:60)-w*scale)/2-lo*scale;Y=(innerHeight-(mobile()?75:0)-h*scale)/2-top*scale;view()
}
surface.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0014),e.clientX,e.clientY)}
surface.onpointerdown=e=>{
 if(mode==='draw'&&!space&&e.button!==1)return beginInk(e)
 if(e.target.closest('label,a,path')||drag)return
 let a=e.target.closest('article'),id=a?.node.id
 if(mode==='hand'||e.button===1||space)a=null
 else if(a&&(mode==='connect'||e.target.closest('.pin'))){
 if(selected==null||mode!=='connect')setMode('connect',id)
 else{if(selected!==id)change(()=>{let i=state.edges.findIndex(e=>e.includes(id)&&e.includes(selected));if(i<0)state.edges.push([selected,id]);else state.edges.splice(i,1)});setMode('select')}return}
 else setMode('select',id??null)
 drag={a,x:e.clientX,y:e.clientY,left:a?a.node.x:X,top:a?a.node.y:Y,p:e.pointerId};e.target.setPointerCapture(e.pointerId)
}
surface.onpointermove=e=>{
 if(stroke&&stroke.id===e.pointerId){stroke.s.d+='L'+point(e);stroke.path.setAttribute('d',stroke.s.d);return}
 let d=drag;if(!d||e.pointerId!==d.p)return
 let x=e.clientX-d.x,y=e.clientY-d.y;if(!d.moved&&Math.hypot(x,y)<4)return
 if(d.a){if(!d.moved){past.push(structuredClone(state));if(past.length>50)past.shift();future=[]}d.a.node.x=d.left+x/scale;d.a.node.y=d.top+y/scale;place(d.a);lines()}
 else{X=d.left+x;Y=d.top+y;view()}d.moved=true
}
surface.onpointerup=surface.onpointercancel=e=>{if(stroke?.id===e.pointerId)return endInk();if(drag?.p!==e.pointerId)return;if(drag.a&&drag.moved){save();undo.disabled=false;redo.disabled=true}drag=null}
surface.ondblclick=e=>{if(mode==='draw'||e.target.closest('label,a,path,.pin'))return;let a=e.target.closest('article');if(a)edit(a.node);else create('idea',(e.clientX-X)/scale,(e.clientY-Y)/scale)}
function ask(title,fields,callback,ok='Save'){
 $('#modal h2').textContent=title;$('#submit').textContent=ok;let area=$('#fields');area.replaceChildren()
 let controls=fields.map(([name,value='',type='input',optional=false])=>{let l=el('label');l.textContent=name;let c=el(type);if(type==='select')['Butter','Peach','Mint','Lilac','Sky'].forEach((s,i)=>c.add(new Option(s,i)));if(type==='textarea')c.rows=5;c.value=value;c.required=!optional;c.oninput=()=>c.setCustomValidity('');l.append(c);area.append(l);return c})
 $('#form').onsubmit=e=>{e.preventDefault();let values=controls.map(c=>c.value.trim());for(let [i,c] of controls.entries())if(c.required&&!values[i])return invalid(i,'Enter some text')
 function invalid(i,msg){controls[i].setCustomValidity(msg);controls[i].reportValidity()}
 try{callback(...values);modal.close()}catch(err){invalid(controls.length>1?1:0,err.message)}}
 modal.showModal();controls[0].focus()
}
$('#cancel').onclick=()=>modal.close()
function create(type,x=(innerWidth/2-X)/scale,y=(innerHeight/2-Y)/scale,extra={}){
 edit({type,id:uid(),x:x-125,y:y-75,...extra},true)
}
function edit(n,fresh=false){
 let t=n.type,fields=[['Title',n.title]]
 if(t==='task')fields.push(['Tasks, one per line',n.body,'textarea'])
 if(t==='link')fields.push(['Web address',n.body])
 if(['idea','note'].includes(t))fields.push(['Details',n.body,'textarea',true])
 if(t==='note')fields.push(['Paper color',n.color||0,'select'])
 ask((fresh?'Add ':'Edit ')+({idea:'idea',note:'sticky note',task:'checklist',image:'image',link:'link'})[t],fields,(title,body,color)=>{
 if(t==='link'){let u=new URL(/^https?:\/\//i.test(body)?body:'https://'+body);if(!['https:','http:'].includes(u.protocol))throw Error('Use a web address');body=u.href}
 if(t==='task')body=body.split('\n').map(s=>s.trim()).filter(Boolean).join('\n')
 change(()=>{if(t==='task')n.done=body.split('\n').map(s=>!!n.done?.[n.body?.split('\n').indexOf(s)]);Object.assign(n,{title,body,color});if(fresh)state.nodes.push(n);setMode('select',n.id)})
 if(fresh&&scale<.55)fit([n])
 })
}
function upload(file){
 if(!file)return;let img=new Image(),url=URL.createObjectURL(file)
 img.onload=()=>{URL.revokeObjectURL(url);if(review||show)return;let c=el('canvas'),s=Math.min(1,1200/Math.max(img.width,img.height));c.width=Math.max(1,img.width*s);c.height=Math.max(1,img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);create('image',undefined,undefined,{title:file.name.replace(/\.[^.]+$/,''),src:c.toDataURL('image/webp',.83),ratio:c.width/c.height})}
 img.onerror=()=>{URL.revokeObjectURL(url);alert('Choose a browser-readable image.')};img.src=url
}
$('#file').onchange=e=>{upload(e.target.files[0]);e.target.value=''}
surface.ondragover=e=>e.preventDefault();surface.ondrop=e=>{e.preventDefault();upload(e.dataTransfer.files[0])}
document.onpaste=e=>{if(!review&&!show&&!modal.open&&e.clipboardData.files.length)upload(e.clipboardData.files[0])}
$('#generate').onclick=()=>ask('Generate mind map',[['Central topic',get(selected)?.title||''],['Branches, one per line. Add subtopics after a colon.','Goals: Short term, Long term\nIdeas\nResources: People, Tools\nNext steps','textarea']],(title,outline)=>{
 let start=Math.max(0,...state.nodes.map(n=>n.x+n.w+180)),nodes=[],edges=[],y=0
 function node(title,x,y,parent){let n={id:uid(),type:'idea',title,x:start+x,y};nodes.push(n);if(parent)edges.push([parent.id,n.id]);return n}
 let root=node(title,0,0);root.hero=true
 for(let row of outline.split('\n').filter(s=>s.trim())){let [label,...rest]=row.split(':'),children=rest.join(':').split(',').map(s=>s.trim()).filter(Boolean),branch=node(label.trim()||'Branch',440,y,root),first=y
 for(let s of children){node(s,820,y,branch);y+=150}if(children.length)branch.y=(first+y-150)/2;else y+=150;y+=35}
 root.y=(y-185)/2;change(()=>{state.nodes.push(...nodes);state.edges.push(...edges);setMode('select')});fit(nodes)
},'Generate')
const toolsBar=$('#tools')
for(let [key,title] of Object.entries({select:'Select',hand:'Pan',idea:'Add idea',note:'Sticky note',task:'Checklist',image:'Upload image',link:'Web link',connect:'Connect cards'})){
 if(key==='idea'||key==='connect')toolsBar.append(el('hr'))
 button(toolsBar,key,title,()=>['select','hand','connect'].includes(key)?setMode(key):key==='image'?$('#file').click():create(key)).id=key
}
let undo=button($('#history'),'undo','Undo',()=>travel(past,future)),redo=button($('#history'),'redo','Redo',()=>travel(future,past))
button($('#zoom'),'minus','Zoom out',()=>zoom(.8))
const percent=button($('#zoom'),null,'Actual size',()=>zoom(1/scale))
button($('#zoom'),'plus','Zoom in',()=>zoom(1.25));button($('#zoom'),'fit','Fit board',()=>fit())
$('#theme').onclick=e=>{
 menu.replaceChildren();menu.className='gallery'
 for(let [key,label] of Object.entries({detective:themes.detective,galaxy:themes.galaxy,minimalist:themes.minimalist,...themes})){
  let b=button(menu,null,label,()=>{menu.hidden=true;if(state.theme!==key)change(()=>state.theme=key)},true)
  b.prepend(el('span','swatch '+key));b.setAttribute('aria-pressed',String(state.theme===key))
 }
 menu.hidden=false
 let r=e.currentTarget.getBoundingClientRect()
 menu.style.left=Math.max(4,Math.min(innerWidth-menu.offsetWidth-8,r.right-menu.offsetWidth))+'px'
 menu.style.top=Math.max(4,Math.min(innerHeight-menu.offsetHeight-8,r.bottom+6))+'px'
}
function replaceBoard(data){if((state.nodes.length||state.strokes?.length)&&!confirm('Replace this board? Export first to keep a separate copy.'))return;change(()=>{state=data;setMode('select')});fit()}
function exportBoard(){let a=el('a');a.download=state.name+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function importBoard(){let i=el('input');i.type='file';i.accept='.json';i.onchange=async()=>{try{let data=JSON.parse(await i.files[0].text());if((data.strokes!==undefined&&(!Array.isArray(data.strokes)||!data.strokes.every(validStroke)))||!Object.keys(themes).includes(data.theme)||!Array.isArray(data.edges)||!data.nodes.every(n=>['idea','link','image','task','note'].includes(n.type)&&typeof n.title==='string'&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&(n.type!=='link'||['http:','https:'].includes(new URL(n.body).protocol))&&(n.type!=='image'||[1,2].includes(n.art)||/^data:image\//.test(n.src))&&(n.type!=='task'||typeof n.body==='string'&&Array.isArray(n.done)))||!data.edges.every(e=>e.length===2&&e.every(id=>data.nodes.some(n=>n.id===id))))throw Error();replaceBoard(data)}catch{alert('Choose a valid BrainBoard export.')}};i.click()}
$('#board').onclick=e=>popup(e.currentTarget,[
['Rename board',()=>ask('Rename board',[['Name',state.name]],name=>change(()=>state.name=name))],
['New blank board',()=>ask('New board',[['Name','Untitled']],name=>replaceBoard({name,theme:state.theme,nodes:[],edges:[]}))],
['Export board',exportBoard],['Import board',importBoard],['Restore sample',()=>replaceBoard(demo())]])
const dock=$('#dock'), ink=$('#ink')
let review=null,show=null,stroke=null,pen='Pen',timer=null
let logbook=[]
try{logbook=JSON.parse(localStorage.bbVersions||'[]')}catch{}
function remember(){
 const json=JSON.stringify(state)
 if(logbook.at(-1)?.json!==json)logbook.push({at:Date.now(),json})
 logbook=logbook.slice(-60)
 let start=logbook.length,bytes=0
 while(start>0&&(bytes+=logbook[start-1].json.length)<1450000)start--
 try{localStorage.bbVersions=JSON.stringify(logbook.slice(start))}catch{try{localStorage.removeItem('bbVersions')}catch{}}
}
function graph(){
 const adj=new Map(state.nodes.map(n=>[n.id,[]]))
 for(const [a,b] of state.edges){adj.get(a).push(b);adj.get(b).push(a)}
 const roots=[...state.nodes].sort((a,b)=>Number(b.id===selected)-Number(a.id===selected)||Number(!!b.hero)-Number(!!a.hero)||adj.get(b.id).length-adj.get(a.id).length)
 const seen=new Set(),groups=[]
 for(const r of roots){
  if(seen.has(r.id))continue
  let q=[{n:r,d:0,parent:null}];seen.add(r.id)
  for(let v of q)for(let id of adj.get(v.n.id))if(!seen.has(id)){seen.add(id);q.push({n:get(id),d:v.d+1,parent:v})}
  groups.push(q)
 }
 return groups
}
function organize(kind){
 if(!state.nodes.length){alert('Add a card to organize your board.');return}
 const groups=graph(),all=groups.flat()
 if(!all.length)return
 const W=Math.max(...state.nodes.map(n=>n.w))+96,H=Math.max(...state.nodes.map(n=>n.h))+94
 function put(n,x,y){n.x=x-n.w/2;n.y=y-n.h/2;n.angle=0}
 change(()=>{
 if(kind==='Circular'){
  let r=all.length===1?0:Math.hypot(W,H)/(2*Math.sin(Math.PI/all.length))
  all.forEach(({n},i)=>{let a=i*2*Math.PI/all.length-Math.PI/2;put(n,r*Math.cos(a),r*Math.sin(a))})
 }else if(kind==='Clustered'){
  let buckets=new Map()
  for(let group of groups)for(let v of group){
   let key=groups.length===1?(v.d===0?v:v.branch=v.d===1?v:v.parent.branch):group.length===1?v.n.type:group
   if(!buckets.has(key))buckets.set(key,[])
   buckets.get(key).push(v.n)
  }
  let x=0,y=0,bottom=0,limit=Math.ceil(Math.sqrt(all.length)*1.6)*W
  for(let ns of buckets.values()){
   let cols=Math.ceil(Math.sqrt(ns.length))
   if(x&&x+cols*W>limit){x=0;y=bottom+H*.5}
   ns.forEach((n,i)=>put(n,x+i%cols*W,y+Math.floor(i/cols)*H))
   x+=(cols+.6)*W;bottom=Math.max(bottom,y+Math.ceil(ns.length/cols)*H)
  }
 }else{
  let offset=0
  for(let group of groups){
   let levels=[]
   for(let v of group)(levels[v.d]??=[]).push(v.n)
   let span=Math.max(...levels.map(l=>l.length))
   levels.forEach((l,i)=>l.forEach((n,j)=>{
    let cross=offset+j+(span-l.length)/2
    if(kind==='Tree')put(n,i*W,cross*H);else put(n,cross*W,i*H)
   }))
   offset+=span+.4
  }
 }
 });fit(state.nodes)
}
function drawPath(s){
 const p=document.createElementNS('http://www.w3.org/2000/svg','path')
 for(let [k,v] of Object.entries({d:s.d,stroke:s.color,'stroke-width':s.width,opacity:s.alpha,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'}))p.setAttribute(k,v)
 ink.append(p);return p
}
function validStroke(s){return s&&typeof s.d==='string'&&/^M-?\d+(?:\.\d+)? -?\d+(?:\.\d+)?(?:L-?\d+(?:\.\d+)? -?\d+(?:\.\d+)?)+$/.test(s.d)&&/^#[a-f0-9]{6}$/i.test(s.color)&&Number.isFinite(s.width)&&s.width>0&&s.width<=2000&&[1,.36].includes(s.alpha)}
function point(e){return [Math.round((e.clientX-X)/scale*10)/10,Math.round((e.clientY-Y)/scale*10)/10].join(' ')}
function beginInk(e){
 if(stroke)return
 e.preventDefault();surface.setPointerCapture(e.pointerId)
 let pos=point(e),s={d:'M'+pos+'L'+pos,width:Math.min(2000,+$('#weight').value*(pen==='Highlight'?5:1)/scale),color:$('#pigment').value,alpha:pen==='Highlight'?.36:1}
 stroke={s,path:drawPath(s),id:e.pointerId}
}
surface.onlostpointercapture=e=>{if(stroke?.id===e.pointerId)endInk()}
function endInk(){
 if(!stroke)return
 let s=stroke.s;stroke=null;change(()=>(state.strokes??=[]).push(s))
}
function bar(html){dock.innerHTML=html;dock.hidden=false}
function drawing(){
 setMode('draw')
 bar('<button id="pencil">Pen</button><button id="marker">Highlight</button><input type="color" id="pigment" aria-label="Ink color" value="#ffbd42"><input type="range" min="1" max="12" value="4" id="weight" aria-label="Width"><button id="clearInk">Clear</button><button class="hot" id="doneInk">Done</button>')
 function pick(t){pen=t;$('#pencil').classList.toggle('active',t==='Pen');$('#marker').classList.toggle('active',t==='Highlight')}
 $('#pencil').onclick=()=>pick('Pen');$('#marker').onclick=()=>pick('Highlight');pick(pen)
 $('#clearInk').onclick=()=>{if(state.strokes?.length&&confirm('Clear all drawings?'))change(()=>state.strokes=[])}
 $('#doneInk').onclick=()=>setMode('select')
}
function camera(){return [X,Y,scale]}
function restoreCamera(a){[X,Y,scale]=a;view()}
function timeline(){
 setMode('select');review={original:state,cam:camera()}
 document.documentElement.classList.add('review')
 bar('<b>Time Machine</b><input type="range" id="scrub" min="0" aria-label="Board version"><span id="stamp"></span><button id="backLive">Cancel</button><button id="restore" class="hot">Restore</button>')
 let slider=$('#scrub');slider.max=logbook.length-1;slider.value=slider.max
 slider.oninput=()=>{
  let i=+slider.value,v=logbook[i];state=JSON.parse(v.json);render();fit()
  $('#stamp').textContent=(i+1)+' / '+logbook.length+' · '+new Date(v.at).toLocaleString()
  $('#restore').disabled=i===logbook.length-1
 }
 slider.oninput();$('#backLive').onclick=()=>exitReview(false);$('#restore').onclick=()=>exitReview(true)
}
function exitReview(keep){
 let chosen=state;state=review.original;let cam=review.cam;review=null
 document.documentElement.classList.remove('review');dock.hidden=true
 if(keep){change(()=>state=chosen);fit()}else{render();restoreCamera(cam)}
}
function present(){
 let seq=graph().flat().map(v=>v.n)
 if(!seq.length){alert('Add a card to start a presentation.');return}
 setMode('select');show={seq,i:0,cam:camera()}
 document.documentElement.classList.add('presenting')
 bar('<button id="previous">←</button><span id="position"></span><button id="forward">→</button><button id="autoPlay">Play</button><button id="stopShow">Exit</button>')
 $('#previous').onclick=()=>slide(-1);$('#forward').onclick=()=>slide(1);$('#stopShow').onclick=stopShow
 $('#autoPlay').onclick=()=>{if(timer)return pauseShow();if(show.i===seq.length-1){show.i=0;slide(0)}timer=setInterval(()=>slide(1),5000);$('#autoPlay').textContent='Pause'}
 slide(0)
}
function slide(step){
 const seq=show.seq;show.i=Math.min(seq.length-1,Math.max(0,show.i+step))
 let n=seq[show.i];scale=Math.max(.01,Math.min(2.2,innerWidth*.78/n.w,(innerHeight-140)/n.h))
 X=innerWidth/2-(n.x+n.w/2)*scale;Y=innerHeight/2-35-(n.y+n.h/2)*scale;view()
 for(let a of items.children)a.classList.toggle('current',a.node===n)
 $('#position').textContent=(show.i+1)+' / '+seq.length
 $('#previous').disabled=!show.i;$('#forward').disabled=show.i===seq.length-1
 if($('#forward').disabled)pauseShow()
}
function pauseShow(){clearInterval(timer);timer=null;$('#autoPlay').textContent='Play'}
function stopShow(){
 pauseShow();document.documentElement.classList.remove('presenting');dock.hidden=true
 for(let a of items.children)a.classList.remove('current')
 restoreCamera(show.cam);show=null
}
function chooseLayout(b){popup(b,['Tree','Circular','Clustered','Hierarchical'].map(k=>[k,()=>organize(k)]))}
const actions=[['Auto Organize',()=>chooseLayout($('#arrange'))],['Freehand Drawing',drawing],['Time Machine',timeline],['Presentation Mode',present]]
for(let [i,id] of ['arrange','draw','time','present'].entries()){
 let b=$('#'+id);b.onclick=()=>{if(mode==='draw')setMode('select');actions[i][1]()};b.title=actions[i][0]
}
$('#more').onclick=e=>popup(e.currentTarget,[['Auto Organize',()=>chooseLayout($('#more'))],...actions.slice(1)])

let space=false
document.onkeydown=e=>{if(modal.open||stroke||drag)return
 if(review){if(e.key==='Escape')exitReview(false);return}
 if(show){if(e.key==='Escape')stopShow();else if(e.key==='ArrowLeft')slide(-1);else if(e.key==='ArrowRight'||e.code==='Space'){e.preventDefault();slide(1)}return}
 if(e.key==='Escape'){menu.hidden=true;setMode('select')}
 if(e.code==='Space'){space=true;e.preventDefault()}
 if(e.key==='Delete'||e.key==='Backspace')remove()
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();(e.shiftKey?redo:undo).click()}
 if(e.key==='Enter'&&selected!=null&&!e.target.closest('button'))edit(get(selected))
}
document.onkeyup=e=>{if(e.code==='Space')space=false}
window.onblur=()=>space=false
window.onresize=()=>{stars();show?slide(0):fit()}
remember()
render();setMode('select');fit()
