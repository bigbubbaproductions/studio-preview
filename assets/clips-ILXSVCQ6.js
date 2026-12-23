import{c as still,d as onMotion}from"./chunk-6GG3EEBE.js";
// Every clip is a picture first. Its film is fetched when it comes into view, has no sound, and stands still while the page's animations are paused.
// The film lives in a shadow root: the studio's music stops for every <video> it finds in the page, and it should go on here.
const clips=[...document.querySelectorAll("[data-clip]")],seen=new Set,films=new Map,thrifty=navigator.connection?.saveData;
function film(box){
  let v=films.get(box);if(v)return v;
  v=document.createElement("video");v.muted=v.loop=v.playsInline=!0;v.tabIndex=-1;v.setAttribute("aria-hidden","true");
  Object.assign(v.style,{position:"absolute",inset:"0",width:"100%",height:"100%",objectFit:"cover",opacity:"0",pointerEvents:"none"});
  for(const kind of["webm","mp4"]){const s=document.createElement("source");s.src=box.dataset.clip+"."+kind;s.type="video/"+kind;v.append(s)}
  v.addEventListener("playing",()=>{v.style.opacity="1"});
  box.attachShadow({mode:"open"}).append(document.createElement("slot"),v);films.set(box,v);return v
}
function turn(box){if(seen.has(box)&&!still()&&!thrifty)film(box).play().catch(()=>{});else films.get(box)?.pause()}
if(typeof IntersectionObserver=="function"){
  const eye=new IntersectionObserver(list=>{for(const e of list){e.isIntersecting?seen.add(e.target):seen.delete(e.target);turn(e.target)}},{rootMargin:"120px 0px"});
  for(const box of clips)eye.observe(box);
  onMotion(()=>clips.forEach(turn))
}
