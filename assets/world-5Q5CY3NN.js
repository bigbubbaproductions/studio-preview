import{a as Xo}from"./chunk-QOXNGGDR.js";import{a as Go,b as Oo,c as Wo,d as jo}from"./chunk-K3PJLF5L.js";import{a as Vo}from"./chunk-GWLTWFC7.js";import{a as Do,b as No,c as te,d as Oe,e as Mt,f as eo,g as we,h as Bo,k as be}from"./chunk-6GG3EEBE.js";import{a as le,b as to}from"./chunk-A7UQHJ7Y.js";import{a as Fo}from"./chunk-7OYQMURU.js";var oo=1.2570000000000001,We=[2.809,-1.278,.552],ut=[2.954+.462*Math.sin(.19),-.478-.462*Math.cos(.19),1.631],At=e=>Math.min(1,Math.max(0,e));function tt(e){let n=At(e);return n*n*(3-2*n)}function Yo(e,n){let r=At(e/n);return 4*r*(1-r)}function dt(e,n){return 1-tt(Math.abs(e)/n)}var $o=e=>.73*(1-Math.exp(-9.26*e)),Bn=(ut[2]-We[2]-$o(.357))/(.357*.357),Ue=oo+.222+.132;function Ko(e){let n=Math.min(Ue,Math.max(0,e)),r=At((n-.094)/(.9-.094)),a=Math.max(0,n-.9),o=a-.357,i=4*r*(1-r),s=i*(1-tt((r-.52)/.48)),c=tt(n/.19)*(1-tt((r-.11)/.65)),l=tt((r-.23)/.77)*(1-tt((a-.105)/.4)),f=We[0]+(ut[0]-We[0])*l+s*.617,b=We[1]+(ut[1]-We[1])*l-s*.312-c*.248,h=We[2]+(ut[2]-We[2])*r+1.63*i;o>=0?h=We[2]+.126*Yo(o,.222)+.042*Yo(o-.222,.132):a>0&&(h=ut[2]-$o(a)-Bn*a*a);let p=10.4*r+(Math.PI*4-10.4)*(1-(1-At(a/(Ue-.9)))**3),u=.132*dt(n-.087,.078)+.124*dt(o,.036)+.056*dt(o-.222,.028),v=u-.07*dt(n-.214,.098)-.12*dt(n-.9,.094);return{x:f,y:b,z:h-.248*u,backspin:p,squash:v}}var Zo=`
  t=cue[5];
  if(id==4&&material==19){
    // Rotate the free cloth about its cord. A little wave travels along
    // the eaves, starting at the lamp when a shot drops through.
    float along=(p.y+.895)/2.443;
    float drop=max(0.,2.487-.215*sin(along*3.14159)-p.z);
    float lag=max(0.,t-${.9}-.20*along);
    float cheer=t<${Ue}?1.34*sin(29.*lag)*exp(-7.8*lag):0.;
    mat2 wave=turn(.157+.18*sin(time*3.36-5.*along)+.05*sin(time*8.71)+cheer);
    vec2 hem=vec2(.33,-1.)*drop;
    p.xz+=wave*hem-hem;
    n.xz=wave*n.xz;
  }
  if((id==4||id==5)&&t<${Ue}){
    if(id==5){
      vec3 rel=p-vec3(2.809,-1.278,.552);
      mat2 spin=mat2(rotation.x,rotation.y,-rotation.y,rotation.x);
      rel.xz=spin*rel.xz;
      n.xz=spin*n.xz;
      vec3 shape=vec3(1.+.5*shot.w,1.+.5*shot.w,1.-shot.w);
      p=shot.xyz+rel*shape;
      n/=shape;
    }else if(t>.798&&p.z<2.15&&material!=19){
      vec3 rim=vec3(3.041254,-.931686,1.631);
      float d=t-${.9};
      float kick=sin(46.*max(0.,d))*exp(-12.*max(0.,d));
      float flex=smoothstep(-.074,-.004,d)*(1.-smoothstep(.024,.105,d));
      // The bracket faces down the local -Y axis of the tilted board.
      float reach=dot(p.xy-vec2(2.954,-.478),vec2(.188859,-.982004));
      if(reach>.188&&(material==13||material==0)){
        vec2 radial=p.xy-rim.xy;
        float r=length(radial);
        vec2 outwards=radial/max(.001,r);
        float spread=.016*flex;
        if(material==0){
          float row=clamp((1.619-p.z)/.393,0.,1.);
          float delay=d-.116*row;
          float whip=max(0.,delay-.02);
          float spring=sin(33.*whip)*exp(-7.7*whip);
          // Start lifting the strings just ahead of impact. Pull the
          // lower mesh down with the ball and let the hem follow it.
          float strain=smoothstep(-.087,.027,delay)*(1.-smoothstep(.053,.23,delay));
          p.z+=row*(-.126*strain+.063*spring);
          float section=(p.z-shot.z)/(1.-shot.w);
          float width=sqrt(max(0.,.281*.281-section*section))*(1.+shot.w*.5);
          float cord=.27-.116*pow(row,.62);
          spread=max(spread+.05*row*strain,width-cord);
          p.xy+=row*(shot.xy-rim.xy)*strain+.057*row*spring*vec2(.61,-1.);
        }
        p.xy+=outwards*spread;
        p.z-=(.024*flex+.034*kick)*smoothstep(.175,.653,reach);
      }
      p.xy+=vec2(.014,-.022)*kick*smoothstep(.16,1.625,p.z);
    }
  }`;var ht=18;function Fn(e,n,r,a,o){let i=Math.max(e,n)/97,s=Math.max(1,Math.round(e/i)),c=Math.max(1,Math.round(n/i)),l=Math.hypot(Math.max(r,e-r),Math.max(a,n-a)),f=document.createElement("canvas"),b=document.createElement("canvas");f.width=b.width=s,f.height=b.height=c*(ht+1);let h=f.getContext("2d"),p=b.getContext("2d");if(!h||!p)return;let u=h.createImageData(s,f.height);for(let v=0;v<c;v++)for(let E=0;E<s;E++){let y=Math.hypot((E+.5)*e/s-r,(v+.5)*n/c-a)/l,d=Math.sin(53.15*E+77.803*v)*823.5,k=d-Math.floor(d),w=Math.floor((y**1.24+.065*k)*(ht-2));for(let z=0;z<=w;z++)u.data[(E+(v+z*c)*s)*4+3]=255;k>.52&&(p.fillStyle=o[Math.floor((k-.52)*8)],p.fillRect(E,v+c*(w+1),1,1))}return h.putImageData(u,0,0),{edge:b,url:"url("+f.toDataURL()+")"}}var no;function Qo(e,n,r){no?.();let a=e.querySelector(r?"[data-island]":"[data-valley]");a.contains(document.activeElement)&&n.focus({preventScroll:!0});let o=matchMedia("(forced-colors:active)");if(te()||document.hidden||o.matches||!e.animate||!("inert"in a)||!window.CSS?.supports?.("mask-size:100% 1900%")||!CSS.supports("mask-image:linear-gradient(black,transparent)")||document.querySelector("dialog[open]"))return;let i=n.getBoundingClientRect();if(i.bottom<=0||i.top>=innerHeight)return;let s=e.getBoundingClientRect(),c=e.querySelector("[data-stage]").getBoundingClientRect(),l=e.querySelector(r?".wordmark":".pixel-mark"),f=l.getBoundingClientRect(),b=getComputedStyle(l).transform,h=l.offsetWidth,p=l.offsetHeight;if(!l.naturalWidth||!h||!p||!s.width||!s.height)return;let u=i.left+i.width*.5-s.x,v=i.top+i.height*.5-s.y,E=e.classList.contains("midnight")?["#edfff3dc","#8dfbe7e8","#47b6ebcf","#6d69b1bb"]:r?["#fff7b3ed","#ffd261e8","#ff8659cf","#e14463c4"]:["#fff3c5e8","#b5f8ffde","#72c6fed9","#9e96efbf"];return()=>{let y=new AbortController,d={capture:!0,passive:!0,signal:y.signal},k=document.createElement("div"),w=[],z=0,T=()=>{if(!y.signal.aborted){y.abort(),clearTimeout(z),no=void 0,w.forEach(R=>R.cancel()),k.remove(),a.inert=!1,e.classList.remove("dissolving");for(let R of["mask","w","x","y"])e.style.removeProperty("--old-"+R)}};try{let R=Fn(s.width,s.height,u,v,E),P=document.createElement("canvas"),M=P.getContext("2d");if(!R||!M)return;P.width=h,P.height=p,M.drawImage(l,0,0,h,p),P.style.left=f.x+(f.width-h)*.5-s.x+"px",P.style.top=f.y+(f.height-p)*.5-s.y+"px",P.style.transform=b;let A=document.createElement("div");A.append(P),k.className="pixel-dissolve",k.setAttribute("aria-hidden","true"),k.append(A,R.edge),e.append(k),e.style.setProperty("--old-mask",R.url),e.style.setProperty("--old-w",c.width+"px"),e.style.setProperty("--old-x",c.x-s.x+"px"),e.style.setProperty("--old-y",c.y-s.y+"px"),a.inert=!0,e.classList.add("dissolving");let D=r?[a,e.querySelector(".sky-art"),A]:[a,A],C=I=>({maskPosition:"0 "+100*I/ht+"%"}),B=I=>({transform:"translateY(-"+100*I/(ht+1)+"%)"}),X=(I,re,oe)=>{let _={duration:oe,easing:"steps("+(re-I)+")",fill:"both"};for(let se of D)w.push(se.animate([C(I),C(re)],_));let Q=R.edge.animate([B(I),B(re)],_);return w.push(Q),Q.oncancel=T,Q},j=performance.now();X(0,3,76).onfinish=()=>{if(y.signal.aborted)return;let I=Math.min(382,620-(performance.now()-j));if(I<145){T();return}try{X(3,ht,I).onfinish=T}catch{T()}},no=T,z=window.setTimeout(T,690);for(let I of["pointerdown","keydown","focusin","click","wheel","scroll","resize","pagehide","bbp:motion","bbp:hour"])window.addEventListener(I,T,d);document.addEventListener("visibilitychange",T,d),o.addEventListener("change",T,d)}catch{T()}}}function Jo(e){if(e.byteLength<12)throw Error("Incomplete scene");let n=new DataView(e),r=n.getUint32(0),a=n.getUint32(4,!0),o=n.getUint32(8,!0);if(r===1111642161){let P=Math.ceil((12+a*15)/4)*4;if(!a||o%3||e.byteLength!==P+4*o)throw Error("Incomplete export");return{attributes:new Uint8Array(e,12,a*15),indices:new Uint32Array(e,P,o),count:a}}let i=r===1111642165,s=i||r===1111642164;if(!s&&r!==1111642162&&r!==1111642163)throw Error("Unknown geometry format");let c=n.getUint32(12,!0);if(!c||a>o||c>a||o%3)throw Error("Incomplete scene");let l=new Uint8Array(e),f=16;function b(P,M){let A=M.length/P,D=M.BYTES_PER_ELEMENT;for(let C=0;C<P;C++){let B=0;for(let X=0;X<A;X++){let j=l[f+X];D>1&&(j|=l[f+A+X]<<8),D===4&&(j|=l[f+2*A+X]<<16|l[f+3*A+X]<<24),B+=j>>>1^-(j&1),M[P*X+C]=B}f+=A*D}}if(s||r===1111642163){let X=function(V,W,q=0){let F=s?n.getUint32(f,!0):0,Y=f+4;if(s&&(f=Y+F*4,F>V||f+V>e.byteLength))throw Error("Incomplete scene");let S=f,G=q?127:0,H=0,ae=0,ie=0,$=f,ce=s?128:255;for(let ne=0;ne<V;ne++){let J=l[$++],K=l[q+ne]&G;if((!J||J===K)&&(J^=K),J===ce){if(s){if(ie>=F)throw Error("Invalid extended reference");let Z=Y+ie++,he=l[Z]|l[Z+F]<<8|l[Z+2*F]<<16|l[Z+3*F]<<24;H=H+(he>>>1^-(he&1))>>>0,J=H}else J=n.getUint32($,!0),$+=4;if(J<ce)throw Error("Invalid extended reference")}else if(J>ce)throw Error("Invalid reference");if(J>ne)throw Error("Invalid reference");B[ne]=J?B[ne-J]:ae++}if(f=$,ae!==W||ie!==F)throw Error("Incomplete scene");return S},j=function(V,W,q,F){let Y=new Uint8Array(V.buffer),S=a*W;for(let G=0;G<a;G++){let H=F[G]*q;C[S++]=Y[H],C[S++]=Y[H+1],C[S++]=Y[H+2],q>3&&(C[S++]=Y[H+3]),q>4&&(C[S++]=Y[H+4],C[S++]=Y[H+5])}};var w=X,z=j;let P=n.getUint32(16,!0),M=n.getUint32(20,!0);f=24;let D=f+c*6+M*3+a*5+o+(s?Math.ceil(c/8)+2*(P+6)+16:4*P);if(!P||!M||P>a||M>a||e.byteLength<D||!s&&(e.byteLength-D)%4)throw Error("Incomplete scene");let C=new Uint8Array(a*15),B=new Uint32Array(o),I=new Int16Array(c*3);if(s){let W=function(q){let F=0;for(let Y=0;Y<c;Y++){let S=l[f+Y]|l[f+Y+c]<<8,G=l[V+(Y>>3)],H=3*Y+q;G&&(F+=I[H-3*G]-I[H-3*G-3]),F+=S>>>1^-(S&1),I[H]=F}f+=c*2};var T=W;let V=f;f+=Math.ceil(c/8);for(let q=0;q<c;q+=8){let F=l[V+(q>>3)];if(F&&F>=q)throw Error("Invalid position reference")}W(0),W(1),W(2)}else b(3,I);let re=X(a,c);j(I,0,6,B);let oe=new Uint16Array(P*2);if(s){let V=function(W){let q=n.getUint16(f,!0),F=n.getUint32(f+2,!0),Y=f+6,S=Y+P,G=S+F*2,H=0,ae=0;if(q<512||q>8192||F>P||G>e.byteLength)throw Error("Invalid UV grid");let ie=new Uint16Array(q);for(let $=0;$<q;$++)ie[$]=Math.round(($+.5)*65535/q);for(let $=0;$<P;$++){let ce=l[Y+$],ne=ce&127;if(ne===127){if(ae>=F||(ne=l[S+ae]|l[S+F+ae]<<8,ne<127||ne>=q))throw Error("Invalid UV delta");ae++}H+=ne>>>1^-(ne&1),H<0?H+=q:H>=q&&(H-=q);let J=ce>>>7,K=(l[G]<<24>>24)*J;G+=J;let Z=ie[H]+K;if(Z*q>>>16!==H||J&&!K)throw Error("Invalid UV offset");oe[2*$+W]=Z}if(ae!==F||G>e.byteLength)throw Error("Incomplete scene");f=G};var R=V;V(0),V(1)}else b(2,oe);X(a,P),j(oe,6,4,B);let _=new Int8Array(3*M),Q=f;if(i)f+=3*M;else if(s){let V=0,W=0;for(let q=0;q<M;q++){V=V+l[f+q]<<24>>24,W=W+l[f+M+q]<<24>>24;let F=l[f+2*M+q];_[3*q]=V,_[3*q+1]=W;let Y=Math.round(Math.sqrt(Math.max(0,16129-V*V-W*W)));_[3*q+2]=(F+(F<128?Y:-Y)&127)-(F&128)}f+=3*M}else b(3,_);X(a,M,i?re:0);let se=i?B.slice(0,a):B;if(i||j(_,10,3,se),s?(C.set(l.subarray(f,f+a*2),13*a),f+=a*2):(b(1,C.subarray(a*13,a*14)),b(1,C.subarray(a*14))),X(o,a),f!==e.byteLength)throw Error("Incomplete scene");if(i){let V=new Int16Array(C.buffer,0,a*3);Gn(V,B,se,M,(W,q,F,Y)=>{let S=q+l[Q+W]<<24>>24,G=F+l[Q+M+W]<<24>>24;_[3*W]=S,_[3*W+1]=G,_[3*W+2]=On(S,G,q,F,Y)+l[Q+2*M+W]}),j(_,10,3,se)}return{attributes:C,indices:B,count:a}}if(e.byteLength!==16+c*11+a*8+o*4)throw Error("Incomplete scene");let h=new Int16Array(c*3),p=new Int8Array(c*3),u=new Uint8Array(c),v=new Uint8Array(c),E=new Uint32Array(a),y=new Uint32Array(o),d=new Uint8Array(a*15),k=new Int16Array(d.buffer,0,a*3);b(3,h),b(3,p),b(1,u),b(1,v),b(2,new Uint16Array(d.buffer,a*6,a*2)),b(1,E),b(1,y);for(let P=0;P<a;P++){let M=E[P];if(M>=c)throw Error("Invalid vertex");for(let A=0;A<3;A++)k[P*3+A]=h[M*3+A],d[a*10+P*3+A]=p[M*3+A];d[a*13+P]=u[M],d[a*14+P]=v[M]}return{attributes:d,indices:y,count:a}}function Gn(e,n,r,a,o){let i=new Int32Array(a*3);function s(l){let f=3*n[l],b=3*n[l+1],h=3*n[l+2],p=e[b]-e[f],u=e[b+1]-e[f+1],v=e[b+2]-e[f+2],E=e[h]-e[f],y=e[h+1]-e[f+1],d=e[h+2]-e[f+2],k=Math.imul(u,d)-Math.imul(v,y)|0,w=Math.imul(v,E)-Math.imul(p,d)|0,z=Math.imul(p,y)-Math.imul(u,E)|0;for(let T=l;T<l+3;T++){let R=3*r[n[T]];i[R]+=k,i[R+1]+=w,i[R+2]+=z}}for(let l=0;l<n.length;l+=3)s(l);function c(l){let f=3*l,b=i[f],h=i[f+1],p=i[f+2],u=Math.max(0,19-Math.clz32(Math.abs(b)|Math.abs(h)|Math.abs(p)));b>>=u,h>>=u,p>>=u;let v=127/(Math.sqrt(b*b+h*h+p*p)||1);o(l,Math.round(b*v),Math.round(h*v),Math.round(p*v))}for(let l=0;l<a;l++)c(l)}function On(e,n,r,a,o){return Math.abs(e-r)+Math.abs(n-a)<=1?o:Math.round(Math.sqrt(Math.max(0,16129-e*e-n*n)))*(o<0?-1:1)}var en=`#version 300 es
precision highp float;
uniform sampler2D atlas;
uniform sampler2D lamplight;
uniform float dusk;
uniform vec4 eye;
uniform vec4 shot;
uniform float cue[12];
uniform vec4 hops[2];
uniform float time;
uniform bool outline;
centroid in vec2 st;
in vec3 norm;
in vec3 point;
in vec3 rest;
flat in float group;
flat in int material;
in float highlight;
out vec4 color;

float hash(vec2 p){
  vec3 a=fract(vec3(p.xyx)*vec3(.1025,.0973,.1031));
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
float noise(vec2 p){
  vec2 i=floor(p),w=fract(p);w=w*w*(3.-2.*w);
  return mix(mix(hash(i),hash(i+vec2(1,0)),w.x),
    mix(hash(i+vec2(0,1)),hash(i+1.),w.x),w.y);
}
float wood(vec2 q,float pixel){
  float wave=noise(q*vec2(1.45,6.3));
  float grain=q.y*13.+wave*1.42+noise(q*vec2(3.,3.))*.41;
  float edge=abs(fract(grain)-.5);
  float stroke=1.-smoothstep(.023,.085+pixel*5.,edge);
  float cut=smoothstep(.4,.67,noise(vec2(q.x*4.,floor(grain)*12.)));
  return (wave-.5)*.136+(cut*(.038-stroke*.25))*(1.-smoothstep(.024,.05,pixel));
}
// These three friends leave the ground. Their old footprints are
// absent from the light maps. Approximate each caster as an upright
// capsule, projecting the nearest part onto planks, rocks and meadow.
float shadeOf(vec3 foot,float radius,float lengthZ,float hop){
  vec2 delta=point.xy-foot.xy;
  float bottom=foot.z+hop-point.z;
  float gap=max(0.,bottom);
  float broad=.072+gap*.303;
  float contact=1.-smoothstep(radius*.67,radius+broad*1.84,length(delta));
  contact*=1.-smoothstep(-.081,1.01,gap);
  vec2 away=mix(vec2(.513,.57),vec2(.414,.143),dusk);
  float high=max(0.,bottom+lengthZ);
  float middle=clamp(dot(away,delta)/dot(away,away),gap,high);
  vec2 offset=delta-away*middle;
  float soft=.064+.207*middle;
  float shadow=1.-smoothstep(radius-soft,radius+soft,length(offset));
  shadow*=(1.-smoothstep(.23,1.71,gap))*(1.-.43*dusk);
  return (.8*contact+.47*shadow)*smoothstep(-.08,.086,bottom+lengthZ);
}
void main(){
  vec3 rgb=texture(atlas,st).rgb;
  float glow=0.;
  if(dusk>0.){
    // The valley darkens first. A last raking stripe of sun travels up the
    // walls and over the shoulder of the crown as the lamps come on.
    float height=clamp((point.z+2.36+.301*point.x-.181*point.y)/7.4,0.,1.);
    float edge=dusk-.568*height;
    float evening=smoothstep(-.07,.427,edge);
    if(material==15)evening=smoothstep(.39,.51,dusk+.074*point.x);
    glow=smoothstep(.01,.32,dusk)*(1.-smoothstep(.62,.97,dusk));
    glow*=.28+.72*(1.-smoothstep(.024,.276,abs(edge-.116)));
    rgb=mix(rgb,texture(lamplight,st).rgb,evening);
  }
  vec3 n=normalize(norm);
  vec3 v=vec3(eye.y*eye.z,-eye.x*eye.z,eye.w);
  vec3 l=normalize(mix(vec3(-.48,-.57,.92),vec3(-.74,-.18,.94),dusk));
  float light=dot(n,l);
  float rim=1.-clamp(abs(dot(n,v)),0.,1.);
  float pixel=max(length(dFdx(point)),length(dFdy(point)));
  float sharp=min(.085,.014+pixel*1.44);
  float highlightEdge=smoothstep(.762-sharp,.762+sharp,light);
  float cut=smoothstep(.296-sharp,.296+sharp,light);
  float dark=1.-smoothstep(-.35-sharp,-.35+sharp,light);
  float brightness=dot(rgb,vec3(.25,.6,.15));
  // Dark ink is violet. Lit edges follow the sun, then the blue of the sky.
  vec3 paper=mix(vec3(1.,.78,.41),vec3(.57,.8,1.),dusk);
  vec3 shade=mix(vec3(.112,.028,.148),vec3(.062,.047,.166),dusk);
  float matte=1.;
  if(material==14||material==15||material==16||material==11)matte=0.;
  if(material==6||material==12)matte=.55;
  if((material>=20&&material<=24)||material>=27)matte=.21;
  float facing=smoothstep(.61,.65,rim)*smoothstep(-.1,.65,dot(n,vec3(.01,.7,.85)));
  vec3 painted=rgb*mix(vec3(.896,.782,.931),vec3(1.065,1.021,.999),cut);
  painted+=paper*(.057*highlightEdge+.084*facing);
  painted+=shade*(.28+.19*dark)*(1.-brightness);
  painted*=1.-.079*dark;
  rgb=mix(rgb,painted,matte*mix(1.,.75,dusk));
  bool bark=material==17||group==6.&&material==13;
  if(material>=1&&material<=3||bark){
    vec2 grain=material==1?vec2(rest.x,rest.z+rest.y):material==2?vec2(rest.y,rest.z+rest.x):vec2(rest.z,rest.x+rest.y);
    if(bark){
      vec2 q=rest.xy-vec2(-1.079,-2.161);
      grain=vec2(rest.z,atan(q.y,q.x)*.52);
    }
    rgb*=1.+wood(grain,pixel);
  }else if(material==4||material==5){
    float band=smoothstep(.04,.075,light)*.34+cut*.46+highlightEdge*.2;
    vec3 crown=mix(vec3(.674,.208,.057),vec3(1.,.693,.161),band);
    float high=smoothstep(3.08,4.39,rest.z);
    if(material==4)rgb=mix(rgb,crown,high*.43*(1.-dusk));
    vec2 q=vec2(rest.x+.64*rest.y,rest.z-.19*rest.x+.17*rest.y);
    float grain=noise(q*vec2(52.,91.))-.5;
    float wash=noise(q*vec2(7.,24.))-.5;
    rgb+=vec3(.91,.68,.47)*(.084*grain*(1.-smoothstep(.012,.03,pixel))+.054*wash);
    rgb+=paper*smoothstep(.73,.77,rim)*smoothstep(.12,.57,n.z)*.23;
    rgb+=vec3(.018,.011,.062)*dusk*(.21+1.5*rim);
    vec3 apricot=vec3(1.11,.87,.88)*rgb+vec3(.016,.001,.024);
    rgb=mix(rgb,apricot,dusk*smoothstep(3.14,3.94,rest.z));
  }else if(material==6||material==12||material==25||material==24){
    float flash=max(dot(normalize(l+v),n),0.);
    float sheen=(smoothstep(.859,.911,flash)*.21+smoothstep(.974,.982,flash)*.33)*(.63+.52*highlight);
    rgb+=sheen*paper+facing*.13;
    if(material==6&&abs(rest.x)<.37&&rest.z>1.8&&rest.y<-.8)
      rgb+=vec3(.28,.114,.012)*dusk;
  }else if(material==7){
    vec2 q=vec2(rest.x-.62*rest.y,rest.z+.11*rest.x+.08*rest.y);
    float bands=noise(q*vec2(1.66,11.));
    float chips=noise(q*vec2(5.2,14.9));
    rgb*=.936+.118*smoothstep(.44,.51,bands)+.102*smoothstep(.68,.74,chips);
    rgb+=vec3(.05,.016,.068)*(1.-cut);
  }else if(material==8||material==9){
    float sun=smoothstep(.54,.56,light);
    rgb=rgb*vec3(.97,1.,1.035)+vec3(.047,.036,.002)*sun*(1.-dusk);
  }
  // The cream stripe is only a few texels across in the lightmap.
  // Follow the stitched seam in the resting fabric as the flags wave.
  if(group==4.&&material==19){
    float along=(rest.y+.895)/2.443;
    float fall=2.487-.215*sin(along*3.14159)-rest.z;
    float stripe=1.-smoothstep(.017,.024+.39*pixel,abs(fall-.129));
    vec3 muslin=mix(vec3(1.,.967,.757),vec3(1.,.782,.567),dusk);
    rgb=mix(rgb,muslin,.83*stripe);
  }
  // The channel pattern spins with the leather. Sun, rim light and
  // the contact shadow on the launch stone stay in world space.
  if(group==5.&&material==0&&cue[5]<${Ue}){
    float flight=smoothstep(.06,.158,cue[5])*(1.-smoothstep(1.12,1.54,cue[5]));
    float key=dot(n,normalize(mix(vec3(-.51,-.69,1.),vec3(.46,-.28,1.),dusk)));
    float shade=smoothstep(-.53,.69,key)*.71+.29*smoothstep(.16-sharp,.16+sharp,key);
    vec3 orange=mix(vec3(.544,.172,.091),vec3(1.,.52,.126),shade);
    orange=mix(orange,orange*vec3(.841,.72,1.04)+vec3(.014,.018,.096),dusk);
    float shine=smoothstep(.75,.86,key)*smoothstep(.27,.94,1.-rim);
    orange+=paper*(.18*shine+.137*rim);
    rgb=mix(rgb,orange,.93*flight);
  }
  if(group==6.||group==7.){
    bool ringsby=group==6.;
    float bottom=point.z-(ringsby?.105:.468);
    float bed=1.-smoothstep(-.069,ringsby?.237:.205,bottom);
    rgb*=1.-vec3(.416,.461,.288)*bed;
    // Trace both branches in the unsquashed trunk coordinates. Let
    // the dark seam under each hand travel as he puts his arms up.
    if(ringsby&&material==13){
      // As an arm rolls up, wash the underside in reflected light.
      float litArm=smoothstep(.05,1.4,hops[0].w);
      vec3 fill=mix(vec3(.46,.126,.066),vec3(.326,.067,.101),dusk);
      rgb+=max(fill-rgb,vec3(0.))*litArm*.79;
    }else if(ringsby&&material==17){
      vec3 local=rest-vec3(-1.079,-2.161,.105);
      vec2 d=vec2(abs(local.x)-.389,local.z-.491);
      float a=hops[0].w-1.004;
      vec2 along=vec2(cos(a),sin(a));
      vec2 off=d-clamp(dot(d,along),-.053,.243)*along;
      float gap=length(vec3(off,local.y+.092+.022*local.x));
      float shadow=1.-smoothstep(.047,.24,gap);
      rgb*=1.-vec3(.27,.42,.288)*shadow;
    }
  }
  if(group==0.&&point.z>-.2&&point.z<1.56){
    float shadow=0.;
    if(point.x<.67&&point.y<.55){
      if(point.x> -1.97&&point.y<-.64)
        shadow+=shadeOf(vec3(-1.079,-2.161,.105),.463+.264*hops[0].y,.844,hops[0].x);
      if(point.x< -1.72&&point.y> -1.84)
        shadow+=shadeOf(vec3(-2.974,-.996,.464),.342+.214*hops[1].y,.445,hops[1].x);
    }else if(point.x>2.13&&point.y<.694){
      vec3 ball=cue[5]<${Ue}?shot.xyz:vec3(2.809,-1.278,.552);
      shadow=shadeOf(ball-vec3(0.,0.,.251),.221,.351,0.);
    }
    shadow=min(1.,shadow);
    rgb*=1.-vec3(.621,.681,.47)*shadow;
    rgb.b+=.058*shadow;
  }
  if(material==18){
    vec3 bounce=mix(vec3(.109,.225,.38),vec3(.393,.182,.111),smoothstep(.19,.45,rgb.r-rgb.b));
    float facing=abs(dot(v,n));
    float beam=sin(6.11*point.x+2.*point.y-2.8*point.z+time*1.12);
    float glint=smoothstep(.949,1.,beam)*smoothstep(.43,.91,facing);
    rgb+=bounce*(.42*(1.-facing)+.169+glint*(.63+.69*dusk));
    rgb+=vec3(.32,.24,.51)*smoothstep(.995,1.,beam)*smoothstep(.26,.92,facing);
    rgb*=1.07+.105*dusk;
  }
  if(material==20||material==22){
    float blink=1.-smoothstep(.0,.09,min(abs(cue[10]-.826),abs(cue[10]-1.979)));
    if(material==20 && rest.y<-.23){
      // Lift the baked iris shadow off a closed lid.
      float eye=length((vec2(abs(rest.x),rest.z)-vec2(.172,6.863))/vec2(.194,.201));
      rgb=mix(rgb,mix(vec3(.995,.817,.478),vec3(.72,.521,.441),dusk),blink*(1.-smoothstep(.85,1.12,eye)));
    }
    if(material==22)rgb=mix(rgb+.049*dusk,vec3(.126,.041,.096),blink);
  }
  // The old monitor casts a soft cherry glow onto the keyboard,
  // its bezel and the cup, in time with the pixel heart.
  if(group==0.&&point.y>1.68&&point.z<1.84&&abs(point.x+.16)<.95){
    vec3 toScreen=vec3(-.16,2.31,1.16)-point;
    float d=length(toScreen);
    float beat=1.-smoothstep(.9,1.62,cue[8]);
    float pulse=beat*abs(sin(8.72*cue[8]));
    float warm=(.026+.12*dusk+.254*pulse)*(1.-smoothstep(.13,.795,d));
    rgb+=vec3(1.,.122,.04)*warm*(.21+.79*max(.0,dot(n,normalize(toScreen))));
    if(material==14&&abs(toScreen.z)<.208&&abs(toScreen.x)<.257&&point.y>2.16&&point.y<2.194){
      float trace=abs(fract(.757*time+.5*point.z)-.5);
      rgb+=vec3(.158,.093,.17)*(1.-smoothstep(.03,.121,trace))*(.58+.57*pulse);
    }
  }
  if(material==23){
    float pulse=.21+.09*sin(time*3.1);
    if(cue[8]<1.62)pulse+=.719*abs(sin(cue[8]*8.72))*(1.-smoothstep(.9,1.62,cue[8]));
    rgb+=vec3(1.,.179,.323)*pulse;
  }
  if(material==25 && cue[9]<1.48){
    float row=round((2.291-point.z)/.145);
    float when=.22+row*.19;
    float strike=1.-smoothstep(.03,.167,abs(cue[9]-when));
    rgb+=vec3(1.,.61,.2)*strike;
  }
  if(material==4&&cue[10]<2.72&&point.z>3.53){
    float shade=(1.-smoothstep(.13,.72,length(point.xy)))*smoothstep(.0,.31,cue[10])*(1.-smoothstep(2.34,2.72,cue[10]));
    rgb*=1.-.52*shade;
  }
  // Rippled light from the creek reaches beneath the deck and over the
  // first outcrop. Fix the pattern to the world through a turn.
  if(point.y<-1.09 && point.z<1.38 && point.x>-.83 && point.x<3.63){
    vec3 source=vec3(1.415,mix(-2.385,-3.37,smoothstep(.0,.64,-point.z)),min(.133,point.z+.17));
    vec3 towards=source-point;
    float radius=dot(towards,towards);
    float reach=(1.-smoothstep(.18,3.94,radius))*(1.-smoothstep(.9,1.37,point.z));
    float lit=.32+.68*max(0.,dot(n,normalize(towards+vec3(.0004))));
    vec2 p=vec2(point.x+.44*point.y,point.z-.27*point.x+.35*point.y);
    float wash=noise(p*vec2(3.1,5.4)+vec2(-.22,-.71)*time);
    float warp=noise(p*vec2(4.2,5.6)+vec2(.513,.31)*time);
    float refractX=sin(18.4*p.x+5.4*warp+time*1.89);
    float refractY=sin(21.*p.y-2.5*time+wash*6.2+refractX);
    float focus=.39*refractX+.52*refractY+.44*sin(7.*p.x+13.3*p.y+time*1.24);
    float caustic=1.-smoothstep(.019,.157+min(fwidth(focus)*.23,.24),abs(focus+.13));
    float ripple=caustic*smoothstep(.25,.79,wash+.2*warp)*(.44+.59*warp);
    float bounce=reach*lit*(.104+.34*ripple+.133*wash);
    rgb+=mix(vec3(.048,.691,.871),vec3(.083,.891,1.57),dusk)*bounce;
    rgb.r*=1.-.44*bounce;
  }
  if(group==1.){
    // Flow along the surface of the creek and down the face of the falls.
    float course=-point.y-min(0.,point.z);
    float swash=sin(course*10.8-time*5.2+sin(point.x*27.)*1.4);
    float stream=smoothstep(.56,.78,swash)*smoothstep(.36,.68,sin(17.*point.x+.93*course));
    rgb+=vec3(.186,.136,.102)*stream;
    float spray=smoothstep(1.47,2.22,-rest.z);
    rgb=mix(rgb,vec3(.72,.971,1.),spray*.76);
    rgb+=vec3(.06,.109,.162)*dusk*smoothstep(.72,.91,sin(27.*point.x-course*7.+time*3.));
  }
  if(material==15)rgb*=1.011+.023*sin(time*2.);
  // Project the drifting bank onto the island along the key light.
  // The thin, warm edge of the cloud arrives before its cooler shadow.
  if(group!=1.&&group!=2.&&material!=15&&point.z>-.94){
    vec2 overhead=point.xy-point.z*vec2(-.528,-.623);
    vec2 wind=vec2(time*.468,time*.075);
    vec2 q=overhead-wind;
    float cloud=noise(vec2(q.x*.264+.09*q.y,q.y*.336+.39));
    float billow=noise(q*vec2(.899,1.28)+.34*cloud+vec2(0.,time*.103));
    float sky=.726*cloud+.274*billow;
    float shadow=smoothstep(.52,.654,sky);
    float fringe=1.-smoothstep(.01,.089,abs(sky-.485));
    float sunlit=smoothstep(-.28,.82,light)*smoothstep(-.88,.11,point.z);
    sunlit*=matte*(1.-dusk*.82);
    rgb*=1.-vec3(.209,.196,.124)*shadow*sunlit;
    rgb+=sunlit*(vec3(.002,.018,.063)*shadow+vec3(.128,.088,.043)*fringe);
  }
  if(glow>.0){
    float light=smoothstep(-.36,.88,dot(n,normalize(vec3(-1.,.28,.17))));
    vec3 peach=vec3(.24,.053,.016)+light*vec3(.41,.18,.035);
    rgb*=1.-glow*vec3(.038,.271,.156);
    rgb+=peach*glow*(.18+.82*brightness+.22*rim);
  }
  // The opaque draw borrows alpha for view depth until the ink pass.
  float near=clamp(.546+(.5-gl_FragCoord.z)*1.86,.13,.907);
  // Treat the falling water and smoke like translucent brushstrokes.
  if(group==1.||group==2.)near=1.;
  color=vec4(rgb,outline?near:1.);
}`;async function tn(e,n){let r=await n(e,`#version 300 es
void main(){
  vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(q*2.-1.,0.,1.);
}`,`#version 300 es
precision highp float;
uniform sampler2D study;
uniform vec2 resolution;
uniform float base;
out vec4 color;
void main(){
  vec2 uv=(gl_FragCoord.xy-vec2(0.,base))/resolution;
  vec4 center=texture(study,uv);
  float width=clamp(resolution.x/397.,.98,5.31);
  vec2 d=vec2(width,0.)/resolution;
  vec4 e=texture(study,uv+d.xy),w=texture(study,uv-d.xy);
  vec4 n=texture(study,uv+d.yx),s=texture(study,uv-d.yx);
  vec4 plus=vec4(e.a,w.a,n.a,s.a);
  float hi=max(max(plus.x,plus.y),max(plus.z,plus.w));
  float lo=min(min(plus.x,plus.y),min(plus.z,plus.w));
  if(hi==0.&&center.a==0.){color=vec4(0.);return;}
  float cover=smoothstep(.019,.188,center.a);
  float stroke=smoothstep(.047,.147,hi-center.a);
  float nick=smoothstep(.098,.237,center.a-lo);
  float outer=1.-smoothstep(.032,.136,lo);
  vec3 pigment=vec3(.135,.036,.153)+center.rgb*vec3(.194,.1,.17);
  float line=max(.79*stroke,.39*nick);
  line=max(line,outer*.91);
  vec3 shade=mix(center.rgb,pigment,line);
  float alpha=max(cover,smoothstep(.061,.62,hi));
  // Let the river, droplets and chimney catch the sky along their edges.
  vec3 avg=(e.rgb+w.rgb+n.rgb+s.rgb+center.rgb*1.64)/(1.64*center.a+dot(plus,vec4(1.))+.002);
  float bright=smoothstep(.24,.51,avg.g)*smoothstep(.23,.45,avg.b-avg.r);
  float pale=smoothstep(.46,.7,min(avg.b,min(avg.r,avg.g)));
  float wash=max(smoothstep(.927,.994,max(hi,center.a)),max(bright*.98,pale*.95)*outer*(1.-smoothstep(.236,.39,uv.y)));
  vec3 glaze=mix(vec3(.094,.644,.886),vec3(.975,.789,.733),smoothstep(.68,.92,uv.y));
  vec3 strokeColor=mix(min(vec3(1.),avg),glaze,.49);
  shade=mix(shade,mix(center.rgb,strokeColor,outer*.85+stroke*.12),wash);
  alpha=mix(alpha,max(smoothstep(.016,.83,center.a),.53*smoothstep(.14,.88,hi)),wash*outer);
  color=vec4(shade*alpha,alpha);
}`),a=e.createTexture();if(!a)throw e.deleteProgram(r),Error("No paper texture");e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);let o=e.getUniformLocation(r,"resolution"),i=e.getUniformLocation(r,"base"),s=0,c=0;return{draw(l,f,b){e.bindTexture(e.TEXTURE_2D,a);let h=s!==l||c!==f;return h&&(e.texImage2D(e.TEXTURE_2D,0,e.RGBA,l,f,0,e.RGBA,e.UNSIGNED_BYTE,null),s=l,c=f),e.copyTexSubImage2D(e.TEXTURE_2D,0,0,0,0,b,s,c),h&&e.getError()!==e.NO_ERROR?!1:(e.useProgram(r),e.uniform2f(o,s,c),e.uniform1f(i,b),e.disable(e.DEPTH_TEST),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST),!0)},dispose(){e.deleteProgram(r),e.deleteTexture(a)}}}var on=`
  if(id==3&&(material>=16&&material<=19||material>=23&&material<=26)){
    const vec3 perch=vec3(-.81,2.035,.776);
    const float scale=1.;
    const float yaw=150.;
    p=(p-perch)/scale;
    float age=cue[8];
    // Keep both feet planted. Lean around the screen as the table turns.
    float swivel=smoothstep(.0,.755,-eye.y);
    float peek=smoothstep(.45,.94,eye.y);
    float phase=mod(time,8.4);
    float idle=1.-smoothstep(0.,.11,age)+smoothstep(1.43,1.68,age);
    float looking=smoothstep(3.68,3.93,phase)-smoothstep(5.03,5.38,phase);
    float snack=idle*(smoothstep(1.4,1.65,phase)-smoothstep(2.69,2.97,phase));
    float chew=snack*(.5+.5*cos(phase*18.));
    // Dip on the first beat. Toss through the second beat and catch
    // on the third, then take a last bite as the heart settles.
    float f=clamp((age-.198)/.684,0.,1.);
    float arc=4.*f*(1.-f);
    float dip=1.-smoothstep(.0,.12,min(abs(age-.113),abs(age-.968)));
    float lift=smoothstep(.108,.198,age)-smoothstep(.882,1.,age);
    float bite=smoothstep(1.,1.21,age)-smoothstep(1.36,1.599,age);
    float breath=.014*sin(3.67*time);
    if(material==19){
      float tuft=smoothstep(.161,.539,p.z);
      float swing=.053+.061*sin(2.25*time-.92*tuft)+.034*sin(4.04*time-.48*tuft);
      float flick=.124*sin(11.28*age-.647*tuft)*(1.-idle);
      mat2 sweep=turn((swing+flick)*tuft);
      vec2 base=vec2(-.19,.188);
      p.xz=base+sweep*(p.xz-base);
      n.xz=sweep*n.xz;
    }else{
      mat2 stance=turn(radians(yaw));
      p.xy=transpose(stance)*p.xy;
      n.xy=transpose(stance)*n.xy;
      if(material==17||material==18){
        bool nut=material==18;
        float wrist=nut?1.:smoothstep(.054,.192,-p.y);
        if(nut){
          mat2 roll=turn(6.283185*f);
          vec2 core=vec2(0.,.235);
          p.xz=core+roll*(p.xz-core);
          n.xz=roll*n.xz;
        }
        mat2 scoop=turn(.12*dip-.491*lift-.34*bite-.301*snack-.113*chew);
        vec2 joint=vec2(-.026,.307);
        p.yz=joint+scoop*(p.yz-joint);
        n.yz=scoop*n.yz;
        p.y-=.093*lift*wrist;
        if(nut)p.xz+=vec2(.119+.151*swivel,.76)*arc;
        else{
          p.x+=.091*arc*wrist*sign(p.x);
          p.z+=(.097+.025*sign(p.x))*arc*wrist;
        }
      }
      if(material>=23){
        float side=sign(p.x);
        if(material==24){
          float twitch=1.-smoothstep(.0,.148,abs(phase-5.58-.084*side));
          mat2 ear=turn(side*(.55*twitch+.28*dip-.121*lift+.19*swivel-.065*sin(5.*time)));
          vec2 base=vec2(.118*side,.582);
          p.xz=base+ear*(p.xz-base);
          n.xz=ear*n.xz;
        }
        if(material==25){
          float tick=min(min(abs(phase-1.47),abs(phase-6.07)),abs(age-.96));
          float blink=1.-smoothstep(.013,.109,tick);
          float arch=(p.x-.104*side)*21.;
          p.z=mix(p.z,.516-.028*arch*arch,.93*blink);
          if(gloss>.99)p.y+=.105*blink;
        }
        if(material==26)p.z-=.014*chew;
        vec3 neck=vec3(0.,-.011,.378);
        p-=neck;
        mat2 tip=turn(.136+.148*looking+.132*bite-.25*arc+.043*sin(2.37*time));
        mat2 chin=turn(-.149+.198*snack+.072*chew+.201*bite-.476*arc-.082*lift+.062*dip);
        mat2 look=turn(.092-.683*looking*idle-.671*dip+(.216+.12*swivel)*arc-.258*peek+.063*sin(2.11*time));
        p.xz=tip*p.xz;n.xz=tip*n.xz;
        p.yz=chin*p.yz;n.yz=chin*n.yz;
        p.xy=look*p.xy;n.xy=look*n.xy;
        p+=neck;
      }
      float upper=material==16?smoothstep(.073,.229,p.z):1.;
      stance*=turn(1.049*swivel*upper);
      p.xy=stance*p.xy;
      n.xy=stance*n.xy;
      float stand=breath-.058*dip+.053*lift+.017*arc-.015*chew;
      stand-=.074*swivel*(1.-.78*dip);
      p.z+=stand*upper;
      p.xy+=upper*(vec2(-.033,.051)*peek-vec2(.069,.133)*swivel);
    }
    p=p*scale+perch;
    id=0;
    material=14;
  }`;var ro=`
uniform vec4 eye;  // yaw cos, yaw sin, pitch cos, pitch sin
uniform vec4 lens; // world scale, width/height, 1/height, 1/width
uniform vec3 hour; // seconds, nightfall, seconds since a splash
#define clock hour.x
#define night hour.y
#define tap hour.z

vec4 project(vec3 p,vec2 offset){
  vec3 q=p-vec3(0,0,1.04);
  float back=dot(q.xy,vec2(-eye.y,eye.x));
  vec2 screen=vec2(dot(q.xy,eye.xy),back*eye.w+q.z*eye.z)+offset;
  // Keep distant spray inside the far plane on very tall screens.
  return vec4(screen*lens.x*vec2(1.,lens.y),clamp((back*eye.z-q.z*eye.w)*.1,-.98,.98),1.);
}
float seed(float i){
  float x=fract((i+49.7)*.1031);
  x*=x+33.33;
  return fract(x*(x+x));
}
`,io=`
uniform vec4 lens;
uniform vec3 hour;
#define clock hour.x
#define night hour.y
#define tap hour.z
out vec4 color;
float rand(vec2 p){
  vec3 a=fract(vec3(p.xyx)*vec3(.1025,.0973,.1031));
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
float wash(vec2 p){
  vec2 i=floor(p),w=fract(p);w=w*w*(3.-2.*w);
  return mix(mix(rand(i),rand(i+vec2(1,0)),w.x),
    mix(rand(i+vec2(0,1)),rand(i+1.),w.x),w.y);
}
float margin(){
  vec2 p=gl_FragCoord.xy*lens.wz;
  float sides=smoothstep(0.,.042,min(p.x,1.-p.x));
  // Print art, postcards and the no-WebGL still have a square crop.
  return lens.y>.999?sides*smoothstep(.002,.066,min(p.y,1.-p.y)):sides;
}
`,ao="vec2(1.49,-2.68)",nn=`
float surgeTime(float x,float t){return tap-1.21-t-.121*x*x;}
`,Wn=`#version 300 es
precision highp float;
${ro}
${nn}
out vec3 flow;
flat out float fork;
out vec3 world;
void main(){
  fork=0.;
  if(gl_InstanceID>=72){
    // The side currents peel away from the banks. Their crests hang
    // for a beat at the shoulder before they break into separate drops.
    float id=float(gl_InstanceID-72);
    float b=seed(id+11.),c=seed(id+73.);
    float signX=gl_InstanceID%2==0?1.:-1.;
    float hand=1.-2.*float(gl_VertexID&1);
    float t=float(gl_VertexID/2)/48.;
    float run=t-clock;
    float drift=sin(6.87*run+id*1.19);
    float f=cos(18.3*run+id*1.407);
    float head=.121+.047*b;
    float z=head+t*(.275*b-4.13*t-.277*c)+.026*drift;
    float x=1.427+signX*(.364+.156*b+t*(.063+.153*c))-.078*t;
    float y=-3.026-t*(.41+.63*b);
    x+=t*(.069*drift+.013*f);
    y+=.027*drift;
    float scale=(.014+.031*c+.009*drift)*(.872+.414*f)*(1.-.764*t);
    vec3 p=vec3(x,y,z);
    p.xy+=eye.xy*hand*scale;
    gl_Position=project(p,vec2(0));
    flow=vec3(hand,t,b);
    world=p;
    fork=id+1.;
    return;
  }
  int i=gl_InstanceID+(gl_VertexID&1);
  float row=float(i);
  float a=6.2831853*float(gl_VertexID/2)/48.;
  float t=row<16.?(row-16.)*.096:(row-16.)*.037;
  float r=max(0.,-t*1.56),s=max(0.,t);
  float q=sin(a),side=cos(a);
  float ridge=exp(-5.5*s);
  float y=-3.038+r-.249*(1.-ridge)-.19*s;
  float z=.176-.064*exp(-4.*r)-s*(.33+3.68*s);
  float x=1.43+.16*r+.022*r*r-.085*s-.045*(1.-ridge);
  float width=.564+.212*smoothstep(0.,.87,r)-.409*smoothstep(1.05,2.44,r)
            -.147*(1.-exp(-3.8*s))+.028*smoothstep(.7,1.5,s);
  vec3 normal=normalize(vec3(0.,-(.33+7.36*s)*exp(-4.*r),1.37*ridge+.19));
  float run=t-clock;
  float streak=sin(11.6*q+4.1*t+1.1*sin(run*5.1+q));
  float swell=sin(q*4.7+run*7.9)*.58+.42*sin(q*8.9+run*12.4);
  float veil=smoothstep(-.16,.58,t);
  // The bow wave starts on the sheet, where the trout leaps.
  float pulse=(1.-smoothstep(.08,.362,abs(t-tap-.373)))*smoothstep(.0,.152,tap);
  // A small forward roll follows the returning splash over the lip.
  float wake=surgeTime(q,t);
  pulse+=(1.-smoothstep(.016,.16,abs(wake)))*smoothstep(1.087,1.237,tap);
  float jitter=(.008+.021*veil)*swell;
  float ripple=(.012+.014*veil)*streak+jitter+.006*sin(5.5*q-12.3*run+1.6*y);
  x+=.022*veil*sin(5.5*run)+.009*swell;
  width+=.082*pulse+.016*streak+.041*veil*swell;
  float sway=sin(14.*run+3.5*q)+.67*cos(4.3*t-3.*clock);
  width+=(.021*sway-.016)*veil;
  vec3 p=vec3(x+q*width,y,z);
  p.xy+=eye.xy*min(s*s,2.6)*(.062+.047*sin(5.*run));
  p+=normal*(ripple+(.103-.052*veil)*(side-.81)+.107*pulse);
  gl_Position=project(p,vec2(0));
  flow=vec3(q,t,side);
  world=p;
}`,jn=`#version 300 es
precision highp float;
${io}
${nn}
uniform vec4 eye;
in vec3 flow;
flat in float fork;
in vec3 world;

// A broken, pointed highlight. One mark per cell, with each column
// staggered so a row of marks never descends in lockstep.
float brush(vec2 p,float blur){
  p.y+=floor(p.x)*.385;
  float f=rand(floor(p));
  vec2 q=fract(p)-.5;
  q.x+=.18*(f-.5)-.146*q.y;
  float tip=max(0.,1.-abs(q.y)/(.13+.31*f));
  float stroke=(.065+.143*f)*tip;
  return (1.-smoothstep(stroke-blur,stroke+blur,abs(q.x)))*smoothstep(0.,.25,tip);
}
float line(float d,float radius,float blur){
  return 1.-smoothstep(radius-blur,radius+blur,abs(d));
}

void main(){
  float x=flow.x,t=flow.y;
  float run=t-clock;
  if(fork>0.){
    float g=wash(vec2(fork,run*11.17));
    float span=smoothstep(.0,.138,t)*(1.-smoothstep(.209+.163*flow.z,.579+.263*flow.z,t));
    float a=smoothstep(.286,.612,g+.161-.574*t-.092*abs(x));
    vec3 tint=mix(vec3(.08,.668,1.),vec3(.922,1.,.991),smoothstep(.19,.671,g+.198*x));
    color=vec4(tint,.905*span*a*margin()*(1.-smoothstep(.46,1.,abs(x))));
    return;
  }
  float pool=1.-smoothstep(-.139,.019,t);
  float fall=smoothstep(.14,.89,t);
  float sunset=4.*night*(1.-night);
  float dx=clamp(fwidth(x),.004,.088);
  float dt=clamp(fwidth(t),.0015,.053);
  float bend=wash(vec2(x*3.94+6.22,run*4.18));
  float u=x+.057*sin(5.17*run+3.5*x)+.113*(bend-.5)+.03*sin(8.6*x+3.27*run);
  float grain=wash(vec2(u*7.96,run*7.86+bend*.68));
  float curl=wash(vec2(u*16.84,run*12.35+grain*.71));
  float side=smoothstep(.735,.994,abs(x));
  float rim=pow(1.-abs(flow.z),2.);
  vec3 deep=mix(vec3(.078,.372,.741),vec3(.049,.156,.593),night);
  vec3 stream=mix(vec3(.026,.713,.919),vec3(.039,.481,.963),night);
  vec3 clear=mix(vec3(.089,.928,.927),vec3(.021,.844,1.),night);
  vec3 mint=mix(vec3(.434,.991,.951),vec3(.291,.984,1.),night);
  vec3 foam=mix(vec3(1.,1.,.948),vec3(.85,1.,1.),night);

  // Broad cut facets alternate on the face of the sheet. A short pale
  // stroke along a fold catches the sun, then thins out into the spray.
  float vane=sin(11.*u+1.37*grain+1.52*bend+1.3*t);
  float ray=.418+.182*vane+.324*(grain-.36)+.356*(bend-.45)-.097*x+.112*(curl-.5);
  vec3 rgb=mix(deep,stream,.28*smoothstep(.0,.54,ray)+.72*smoothstep(.22,.313,ray));
  rgb=mix(rgb,clear,.31*smoothstep(.28,.77,ray)+.65*smoothstep(.413,.488,ray));
  rgb=mix(rgb,mint,.79*smoothstep(.661,.735,ray));
  float seam=line(vane-.25,.136,.082+3.1*dx)*smoothstep(.311,.667,grain);
  float fleck=brush(vec2(u*3.54+.42,run*2.81),min(.238,dx*2.9));
  float gleam=smoothstep(.661,.807,curl)*smoothstep(.382,.659,bend+.207*grain);
  float trace=max(.663*seam,max(fleck,.946*gleam));
  trace=max(trace,.86*side*smoothstep(.26,.587,grain+.09*bend));
  trace=max(trace,.797*smoothstep(.644,.751,.55*grain+.32*bend+.13*curl));
  rgb*=.93+.093*grain+.055*curl;
  // Catch reflected sunlight along the left shoulder and the last
  // warm colors in the sky as the light changes on the island.
  float sun=line(u+.519-.149*grain,.071,.053)*smoothstep(.25,.689,bend+.178*curl);
  rgb=mix(rgb,vec3(1.,.863,.519),sun*(.296-.253*night+.648*sunset));
  rgb+=mint*(.1*rim+.079*gleam);

  // The standing roll over the lip has a dark undercut and a white
  // cap. Sheared tips of foam travel with the faster water below.
  float edge=t+.03+.041*sin(7.1*x+3.*bend)+.029*(curl-.5);
  float bloom=.67*grain+.33*curl;
  float head=1.-smoothstep(.035,.223,abs(edge));
  float lace=edge-.18*smoothstep(.602,.932,bloom);
  float crest=max(line(edge,.023,.016+.32*dt),smoothstep(-.031,.0,edge)*(1.-smoothstep(.0,.079,lace)));
  crest=max(crest,head*smoothstep(.55,.661,bloom));
  trace=max(trace,crest);
  rgb=mix(rgb,deep,.172*line(edge-.095,.039,.067));
  rgb=mix(rgb,mint,head*(.18+.38*bloom));

  // A second surge follows the returning splash over the edge.
  float surge=line(surgeTime(x,t)+.053*(curl-.51),.047,.021+dt);
  trace=max(trace,surge*smoothstep(.094,.623,bloom)*smoothstep(1.09,1.236,tap)*(1.-fall));

  if(pool>0.){
    // Foamy seams at the porch pier and the two stones on the banks.
    float wind=wash(vec2(x*2.6,t*14.26-clock*2.3));
    float wave=sin(27.*t-3.97*clock+3.3*wind+x*1.14);
    vec2 p=world.xy;
    float pier=length(p-vec2(1.43,-1.5))-.135;
    float stone=min(length(p-vec2(1.017,-2.715))-.193,length(p-vec2(2.184,-2.253))-.218);
    float bank=min(pier,stone);
    float wake=line(bank-.064-.021*wave,.023,.007+.39*dt);
    wake=max(wake,.64*line(pier-.184-.031*wave,.015,.008+.442*dt));
    wake*=.599+.401*smoothstep(.323,.61,wind+.091*grain);
    // A rippling reflection of the warm porch light lies between cool
    // shadows. Fine rings run across the reflection when the trout returns.
    float glint=brush(vec2(t*7.+.6*wind,p.x*1.37+.11*clock),min(.27,dt*4.));
    float flash=smoothstep(.83-dt*2.5,.916+dt*2.,wave)*smoothstep(.392,.693,wind+.204*bend);
    vec3 pond=mix(stream*.82,clear,.235+.49*wind+.075*wave);
    pond=mix(pond,mint,smoothstep(.47,.618,wind+.13*wave)*.264);
    pond=mix(deep*.64,pond,.23+.77*smoothstep(-.97,-.44,t));
    pond*=.754+.246*smoothstep(.03,.245,bank);
    float lamp=line(p.x-1.785+.194*wave+.11*eye.y,.134,.065)*smoothstep(-.11,.713,wave);
    pond=mix(pond,vec3(1.,.698,.367),lamp*(.182+.658*night+.406*sunset));
    float radius=length(p-${ao});
    float landing=tap-1.035;
    float inbound=smoothstep(.88,1.014,tap)*(1.-smoothstep(1.034,1.16,tap));
    pond*=1.-.48*(1.-smoothstep(.048,.351,radius))*inbound;
    float ring=min(abs(radius-landing*1.51),abs(radius-landing*1.25+.14));
    float arc=line(radius-tap*1.47,.027,.016+dt)*(1.-smoothstep(.27,.67,tap));
    arc=max(arc,line(ring,.047,.026+dt)*(1.-smoothstep(.335,.652,landing))*smoothstep(.0,.066,landing));
    float riffle=max(max(wake,arc),max(.918*flash,.674*glint)*(1.-.648*lamp*night));
    rgb=mix(rgb,pond,pool);
    trace=max(crest,mix(trace,riffle,pool));
  }

  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  vec3 view=vec3(eye.y*eye.z,-eye.x*eye.z,eye.w);
  float sheen=pow(1.-min(1.,abs(dot(view,n))),2.);
  rgb=mix(rgb,deep,.16*sheen+.17*max(-flow.z,0.));
  rgb=mix(rgb,foam,min(.98,.985*trace+.152*sheen+.182*rim));
  float froth=clamp(.463+.319*vane+.594*(bend-.45),0.,1.);
  float dissolve=smoothstep(.46,1.191,t+.252*(.445-froth));
  rgb=mix(rgb,mix(vec3(.536,.917,1.),vec3(.157,.71,1.),night),.519*dissolve);
  float glaze=smoothstep(.463,.805,grain+.12*(curl-.49))*(1.-.66*trace)*fall;
  rgb=mix(rgb,foam,.193*fall*smoothstep(.49,.707,curl)*smoothstep(.39,.664,bend));
  float alpha=(1.-.045*pool)*(1.-.623*glaze);
  alpha*=1.-dissolve*(.175+.806*smoothstep(.136,.886,1.-froth));
  alpha*=1.-smoothstep(.99,2.2,t)*.67;
  color=vec4(rgb,alpha*margin());
}`,Xn=`#version 300 es
precision highp float;
${ro}
out vec3 drift;
void main(){
  float a=float(gl_VertexID/2)/94.;
  float h=a*(3.62+9.68*a);
  float hand=float(gl_VertexID&1)*2.-1.;
  float i=float(gl_InstanceID);
  // Facing the back porch, fold two little curls of vapour into the
  // same draw as the flue. The lip of the mug and lamp occlude them.
  if(i>=3.){
    float lane=i-3.;
    float t=a*7.3-clock*2.3+2.89*lane;
    float wide=smoothstep(0.,.56,a);
    float x=.039*(lane-.5)+wide*(.033+.056*a)*sin(t);
    vec3 p=vec3(.405,2.093,1.072+a*(.54+.19*lane));
    p.x+=x-.158*a*a;
    p.y+=wide*.062*cos(t*.93);
    gl_Position=project(p,vec2(hand*(.016+.024*a),0.));
    drift=vec3(hand,a,i);
    return;
  }
  float id=i==0.?0.:i==1.?1.:-1.;
  float breeze=clock*.94;
  float t=h*(3.7/(1.+.22*h))-breeze;
  float billow=sin(t)+.31*sin(2.12*t+.7);
  float push=smoothstep(.024,1.,h);
  float fan=smoothstep(.09,2.,h);
  float swell=smoothstep(.01,.54,h);
  float reach=1.-exp(-.42*h);
  float bend=.092*h+.24*push+.69*reach;
  bend+=swell*(.125+.19*reach)*billow+.11*fan*sin(h*1.42-breeze*.41);
  bend+=id*fan*(.18+.11*sin(1.36*t-i));
  float radius=(.12+.16*swell+.43*reach)*mix(1.,.455,abs(id));
  radius*=1.+swell*(.156*sin(5.*h-1.19*clock+id)+.067*billow);
  vec3 p=vec3(1.826,.585,4.254+h);
  p.xy+=swell*vec2(.044*cos(t*1.76),.092*billow);
  float spread=1.-smoothstep(2.,5.,h);
  vec2 offset=vec2(bend+hand*radius,.043*swell*billow*spread);
  gl_Position=project(p,offset);
  drift=vec3(hand,h,id);
}`,Vn=`#version 300 es
precision highp float;
${io}
in vec3 drift;
void main(){
  float h=drift.y,id=drift.z;
  if(id>=3.){
    float pulse=sin(h*8.-clock*2.42+id*3.01);
    float w=.61+.26*pulse;
    float soft=min(.52,.19+fwidth(drift.x)*.31);
    float alpha=1.-smoothstep(w-soft,w+soft,abs(drift.x));
    alpha*=smoothstep(0.,.096,h)*(1.-smoothstep(.13,1.,h));
    color=vec4(mix(vec3(1.,.97,.849),vec3(1.,.764,.55),night),.55*alpha);
    return;
  }
  float run=h-clock*.68;
  float wide=smoothstep(.06,.76,h);
  float thin=smoothstep(.37,3.5,h);
  float curl=wash(vec2(3.22+drift.x*1.42+.56*id,3.65*run));
  float glow=wash(vec2(.96*drift.x+run,1.28*run+.18*clock));
  float grain=wash(vec2(4.2*drift.x+curl,run*6.09+id));
  float x=drift.x+wide*((curl-.51)*.42+(glow-.5)*.25);
  float r=abs(x);
  float width=.485+.31*(glow-.42)+.116*(grain-.5)+.07*sin(run*8.73);
  float soft=.111+.17*thin+.046*wide;
  float edge=1.-smoothstep(width-soft,width+soft,r);
  float silver=smoothstep(.13,.57,x+curl*.22);
  float lace=1.-smoothstep(.01,.077+thin*.07,abs(x-.34+.26*curl));
  vec3 cool=mix(vec3(.775,.661,.792),vec3(.284,.33,.64),night);
  vec3 lit=mix(vec3(1.,.928,.777),vec3(.724,.812,1.),night);
  vec3 rgb=mix(cool,lit,clamp(.46+silver*.57+.15*lace+.25*glow-.093*id,0.,1.));
  rgb+=vec3(.194,.116,.059)*night*(1.-smoothstep(.0,.37,h));
  float alpha=(edge+.09*(1.-smoothstep(.4,.99,r)))*.83;
  alpha*=mix(1.,.76+.41*grain,wide)*mix(1.,.71*wide,abs(id));
  alpha*=.187+.813*exp(-.58*h);
  alpha*=1.-.48*smoothstep(3.,9.,h);
  color=vec4(rgb,clamp(alpha*margin(),0.,1.));
}`,Yn=`#version 300 es
precision highp float;
${ro}
out vec2 uv;
flat out vec4 tint;
flat out int kind;
void main(){
  int i=gl_InstanceID;
  float k=float(i);
  float a=seed(k+135.),b=seed(k+234.),c=seed(k+11.);
  float dir=a<.5?-1.:1.;
  uv=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;
  float size=.018+.025*b;
  vec2 halfSize=vec2(size);
  float tilt=0.;
  vec3 p;
  vec3 ice=mix(vec3(.91,1.,1.),vec3(.41,.96,1.),night);
  vec3 blue=mix(vec3(.046,.693,.983),vec3(.096,.55,1.),night);
  tint=vec4(mix(ice,blue,a*b),1.);
  kind=0;
  if(i<16){
    // Two banks of refracted mist below the rock.
    float t=fract(a+clock*(.375+.095*b));
    p=vec3(1.31+dir*(.16+c*.36)+.15*sin(5.*t+k),-3.12-b*.43,-.48-t*5.37);
    halfSize=vec2(.53+.351*c,.77+.54*b)*(.57+.62*t);
    tint.rgb=mix(vec3(.72,.958,1.),vec3(.123,.687,1.),night);
    tint.a=.21*pow(max(0.,sin(3.14159*t)),.9);
  }else if(i<33){
    // Lace on the roll. Little clumps skim the water, carry over
    // the lip and stretch into the thin filaments of the sheet.
    kind=4;
    float t=fract(b+clock*(1.86+.56*c));
    float u=(a-.5)*.991+.034*sin(k-6.*t);
    p=vec3(1.431+u*(1.-.202*t),-2.924-.415*t,
           .13+.046*sin(t*5.+a*2.)-.226*t*t);
    halfSize=vec2(.03+.038*b,.018+.027*b+t*t*.167);
    tilt=.246*u+.11*sin(k*3.);
    tint=vec4(ice,.847*(1.-smoothstep(.42,.87,t))*smoothstep(.058,.22,t));
  }else if(i<88){
    kind=1;
    float t=fract(clock/(1.36+.31*c)+b)*(1.36+.31*c);
    float s=seed(k+83.);
    p=vec3(1.39+dir*(.36+.21*b)+(.53*c-.17)*t*dir,
           -3.207-(.19+.26*s)*t-.161*b,
           -.023-1.28*t-3.86*t*t+.292*c-.415*s);
    p.x+=.061*sin(9.*t+k);
    halfSize*=vec2(.63,.84+t*2.44);
    tilt=dir*(.112*c-.02)+eye.y*.084;
    tint.rgb=mix(blue,ice,smoothstep(.1,.47,s));
    tint.a=smoothstep(.01,.105,t)*(1.-smoothstep(.703,1.54,t))*.95;
  }else if(i<102){
    kind=2;
    float t=fract(c+clock*(.26+.21*b));
    p=vec3(1.41+(a-.5)*1.277,-3.29-.27*b,.017-t*(2.74+1.28*b));
    float flash=pow(max(0.,sin(t*3.14159)*cos(7.5*t+c*28.)),6.);
    halfSize=vec2(.072+.108*b)*(.58+.68*flash);
    tint=vec4(1.,.983,.784+.195*night,flash);
  }else if(i<114){
    kind=3;
    float t=fract(c+.45*clock);
    p=vec3(1.55+(a-.5)*1.07,-2.22-.845*t,.203+.021*b);
    halfSize=vec2(.056+.142*a,.009+.022*b);
    tint=vec4(ice,sin(t*3.14159)*.92);
  }else if(i<148){
    // Aprons of aerated foam shed from the two banks at the lip.
    kind=1;
    float t=fract(b+clock*(.83+.39*c));
    vec3 source=vec3(1.416+dir*(.28+.21*b),-3.045+.09*c,.135);
    p=source+vec3(dir*(.024+.36*c),-.46-.51*b,.42+c*.88)*t;
    p.z-=t*t*4.06;
    halfSize*=vec2(.811,.95+.94*t);
    tint.a=.94*(1.-smoothstep(.214,.695,t))*smoothstep(.0,.046,t);
  }else if(i<213){
    // A tap throws a distinct, gravity-driven fan of droplets up and out.
    kind=i%7==0?2:1;
    float s=seed(k+685.);
    float t=clamp(tap-.158*s,0.,1.46);
    float angle=6.28318*b;
    p=vec3(1.486+(a-.5)*.681,-3.42,-.264-.61*s);
    vec3 velocity=vec3((.65+1.61*c)*cos(angle)+.43,-.38-.98*abs(sin(angle)),2.35+4.48*a);
    p+=t*velocity;
    p.z-=5.34*t*t;
    float vy=(velocity.y*eye.x-velocity.x*eye.y)*eye.w+(velocity.z-10.68*t)*eye.z;
    tilt=atan(dot(velocity.xy,eye.xy),vy);
    halfSize*=kind==1?vec2(.84,1.04+abs(vy)*.258):vec2(3.2);
    tint.rgb=mix(ice,vec3(.025,.74,1.),.58*s);
    tint.a=smoothstep(.0,.036,t)*(1.-smoothstep(.55,1.13,t))*(.86+.14*c);
  }else if(i<257){
    // A fan of beads follows the trout's tail into the air.
    float t=clamp(tap-.14-.624*b,0.,.61);
    float f=.036+.62*b;
    float arc=4.55531*f;
    p=vec3(1.357+1.05*f+.96*sin(arc),
      -3.496-.413*sin(3.14159*f)+.863*f*f,
      -1.24+1.218*f+9.46*f*(1.-f));
    p+=vec3(.38*c+.85*cos(arc),-c,(1.-f)*2.9)*t;
    p.z-=t*t*7.9;
    p.x+=.15*dir;
    kind=i%4==0?2:1;
    halfSize*=kind==2?vec2(3.9):vec2(.7,1.24);
    tint=vec4(kind==2?vec3(1.,.964,.68):ice,smoothstep(.0,.072,t)*(1.-smoothstep(.12,.396,t)));
  }else if(i<305){
    // Two rings of 24 connected quads form the impact crown.
    // The upper ring flares and the lower one stays narrow.
    float t=clamp(tap-1.041,0.,.344);
    int edge=i-257;
    float angle=float((edge+gl_VertexID%2)%24)*(6.2831853/24.);
    vec2 outward=vec2(cos(angle),sin(angle));
    float rim=float(edge/24+gl_VertexID/2)*.5;
    float tooth=.784+.239*sin(5.*angle)+.134*cos(7.*angle+.6);
    float height=t*(4.724-14.31*t);
    float reach=.125+.663*t+height*.398*rim*rim*tooth;
    p=vec3(${ao}+reach*outward,.141+height*rim*tooth);
    uv.y=2.*rim-1.;
    kind=5;
    tint=vec4(mix(blue,ice,.66),smoothstep(.0,.041,t)*(1.-smoothstep(.195,.334,t)));
    gl_Position=tint.a<.003?vec4(9.,9.,9.,1.):project(p,vec2(0));
    return;
  }else{
    // Beads overtake the rim and scatter across the pool.
    float f=seed(43.+k);
    float t=clamp(tap-1.038-.083*f,0.,.72);
    float angle=k*2.39996; // Scatter by the golden angle.
    float speed=2.668+1.657*a+.462*c;
    vec2 dir2=vec2(cos(angle),sin(angle));
    float radius=.112+.117*c+t*(.312+1.04*f);
    p=vec3(${ao}+radius*dir2,.199+t*(speed-7.6*t));
    float vy=(speed-15.2*t)*eye.z;
    tilt=dot(dir2,eye.xy)*(.425+.57*t)*sign(vy);
    halfSize*=vec2(1.076,1.14+abs(vy)*.291);
    tint=vec4(mix(mix(ice,vec3(1.),.594),blue,a*.444),smoothstep(.0,.035,t)*(1.-smoothstep(.12,.56,t))*(.81+.19*a));
    if(p.z<.152)tint.a=0.;
    kind=i%13==0?2:1;
  }
  vec2 q=uv*halfSize;
  q=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*q;
  gl_Position=tint.a<.003?vec4(9.,9.,9.,1.):project(p,q);
}`,$n=`#version 300 es
precision highp float;
${io}
in vec2 uv;
flat in vec4 tint;
flat in int kind;
void main(){
  vec3 rgb=tint.rgb;
  float opacity=tint.a;
  float d=dot(uv,uv);
  if(kind==0){
    opacity*=max(0.,exp(-3.7*d)-.026);
  }else if(kind==1){
    float r=length(vec2(uv.x*(1.+.52*uv.y),uv.y));
    opacity*=1.-smoothstep(.55,.96,r);
    rgb=mix(rgb,vec3(.099,.754,1.),.38*smoothstep(.38,.85,r));
    rgb+=vec3(.24,.11,.06)*smoothstep(.32,.75,uv.y);
    rgb=mix(rgb,vec3(.974,1.,.903),.71*(1.-smoothstep(.066,.351,length(uv-vec2(-.241,.218)))));
  }else if(kind==2){
    float star=abs(uv.x)+abs(uv.y)+abs(uv.x*uv.y)*10.;
    opacity*=.81*(1.-smoothstep(.67,1.05,star))+.19*max(0.,1.-d);
  }else if(kind==4){
    opacity*=1.-smoothstep(.44,.98,d);
    rgb=mix(rgb,vec3(.994,1.,.954),.73);
  }else if(kind==5){
    float edge=smoothstep(.57,.867,uv.y);
    rgb=mix(rgb,vec3(.985,1.,.95),edge);
    opacity*=.394+.577*edge;
  }else opacity*=1.-smoothstep(.4,.91,abs(uv.x)+abs(uv.y));
  color=vec4(rgb,opacity*margin());
}`;async function an(e,n){let r=[];async function a(i,s){let c=await n(e,i,s);return r.push(c),{program:c,eye:e.getUniformLocation(c,"eye"),lens:e.getUniformLocation(c,"lens"),hour:e.getUniformLocation(c,"hour")}}let o=()=>r.forEach(i=>e.deleteProgram(i));try{let i=await Promise.allSettled([a(Wn,jn),a(Xn,Vn),a(Yn,$n)]),s=b=>{if(b.status==="rejected")throw b.reason;return b.value},c=s(i[0]),l=s(i[1]),f=s(i[2]);return{draw(b,h,p,u,v,E,y,d){let k=(w,z,T)=>{e.useProgram(w.program),e.uniform4f(w.eye,Math.cos(b),Math.sin(b),Math.cos(h),Math.sin(h)),e.uniform4f(w.lens,2/p,y/d,1/d,1/y),e.uniform3f(w.hour,u,v,E),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,z,T)};e.viewport(0,0,y,d),e.depthMask(!1),e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),e.enable(e.CULL_FACE),k(c,98,80),e.disable(e.CULL_FACE),k(l,190,Math.cos(b)<-.09?5:3),k(f,4,E<1.038?257:E<1.685?338:148),e.disable(e.BLEND),e.depthMask(!0),e.viewport(0,(d-y)/2,y,y)},dispose:o}}catch(i){throw o(),i}}var rn=`
  if(material>=27){
    vec3 post=vec3(-2.941,.639,1.44968);
    p-=post;
    float beat=time*4.31;
    float phase=mod(time,8.17);
    float glance=smoothstep(2.15,2.41,phase)*(1.-smoothstep(3.34,3.61,phase));
    float tip=smoothstep(5.74,5.92,phase)*(1.-smoothstep(6.39,6.61,phase));
    float follow=eye.x*smoothstep(-.48,.2,-eye.y);
    float greeting=max(0.,sin(3.14159*clamp(cue[11]/.54,0.,1.)));
    float breath=.009*sin(beat)+.006*cos(beat*.544);
    if(material==31){
      float side=sign(p.y);
      vec2 shoulder=vec2(.171*side,.293);
      float fluff=(.5+.5*sin(31.*time))*(.89*tip+1.53*greeting);
      mat2 wing=turn(side*(fluff+.048*sin(beat)));
      p.yz=shoulder+wing*(p.yz-shoulder);
      n.yz=wing*n.yz;
    }
    if(material>=28&&material<=30){
      vec3 pivot=vec3(-.044,0.,.366);
      if(material==29){
        float blink=min(abs(phase-2.39),abs(phase-6.73));
        p.z=mix(.462,p.z,smoothstep(.012,.096,blink));
      }
      if(material==30){
        mat2 feather=turn(.097*sin(beat*1.48)+.301*tip-.236*greeting);
        vec2 quill=vec2(-.038,.609);
        p.xz=quill+feather*(p.xz-quill);
        n.xz=feather*n.xz;
      }
      p-=pivot;
      mat2 tilt=turn(.078+.208*tip-.168*greeting+.047*sin(beat*.58));
      mat2 nod=turn(.32*glance-.22*greeting+.032*sin(beat));
      mat2 gaze=turn(.68*follow-.29*glance+.107*tip+.055*sin(beat*.43));
      p.yz=tilt*p.yz;n.yz=tilt*n.yz;
      p.xz=nod*p.xz;n.xz=nod*n.xz;
      p.xy=gaze*p.xy;n.xy=gaze*n.xy;
      p+=pivot;
    }
    mat2 hips=turn(.201*follow);
    p.xy=hips*p.xy;n.xy=hips*n.xy;
    p.z+=(breath+.054*greeting-.02*glance)*smoothstep(.052,.316,p.z);
    p+=post;
  }`;function Kn(){let e=[];function n(...h){for(let[p,u,v,E,y,d,k,w]of h)e.push(p,u,v,E,y,d,(k>>16)/255,(k>>8&255)/255,(k&255)/255,w)}function r(h,p,u){let v=Array.from({length:h+1},(E,y)=>u(y,0));for(let E=1;E<=p;E++){let y=v.map((d,k)=>u(k,E));for(let d=0;d<h;d++){let k=v[d],w=v[d+1],z=y[d],T=y[d+1];n(k,w,z,w,T,z)}v=y}}function a([h,p,u],[v,E,y],d,k=0,w=8){r(w,6,(z,T)=>{let R=z*2*Math.PI/w,P=T*Math.PI/6,M=Math.cos(R)*Math.sin(P),A=Math.sin(R)*Math.sin(P),D=Math.cos(P);return[h+M*v,p+A*E,u+D*y,M/v,A/E,D/y,d,k]})}function o(h,p,u,v,E,y,d=0){let k=w=>[...w,0,w[1]<0?-1:1,.3,y,d];for(let w of[-1,1]){let z=[h,p+.024*w,u,0,w,.29,E,d];for(let T=0;T<v.length;T++)n(z,k(v[T]),k(v[(T+1)%v.length]))}}let i=[[-.36,.039,.058],[-.276,.077,.094],[-.175,.151,.17],[-.062,.194,.218],[.072,.216,.236],[.198,.199,.215],[.279,.154,.166],[.336,.094,.11],[.369,0,0]];r(18,i.length-1,(h,p)=>{let[u,v,E]=i[p],y=i[Math.max(0,p-1)],d=i[Math.min(i.length-1,p+1)],k=h*2*Math.PI/18,w=Math.sin(k),z=Math.cos(k),T=z>.94?16077599:z>.35?16744720:z>-.1?16757009:z>-.47?16765502:16774088;return[u,v*w,E*z,-(d[2]-y[2])/(d[0]-y[0]),w,z,T,0]});let s=14957602,c=16745764,l=2691115;o(-.439,0,0,[[-.29,0,.023],[-.473,0,.174],[-.577,0,.203],[-.555,0,.075],[-.512,0,0],[-.55,0,-.078],[-.563,0,-.181],[-.47,0,-.159],[-.29,0,-.023]],c,s),o(-.072,0,.222,[[.119,0,.212],[-.014,0,.326],[-.073,0,.347],[-.069,0,.307],[-.19,0,.314],[-.176,0,.263],[-.238,0,.226],[-.201,0,.137]],16755745,s);for(let h of[-1,1]){let p=v=>v*h,u=p(.177);a([.193,u,.045],[.087,.051,.097],16774335,0,12),a([.207,p(.205),.045],[.066,.037,.081],l,0,12),a([.227,p(.24),.075],[.021,.009,.023],16777214),a([.184,p(.241),.022],[.012,.006,.011],16762504),a([.128,p(.201),-.057],[.051,.012,.029],16738114),a([-.026,p(.156),.136],[.033,.015,.027],12141345),a([-.095,p(.172),.052],[.023,.017,.024],12404003),a([-.16,p(.121),.093],[.026,.018,.021],16772472),a([-.18,p(.139),.016],[.018,.014,.016],12141345),o(-.048,p(.244),-.05,[[.043,p(.184),-.018],[-.089,p(.305),-.009],[-.151,p(.313),-.061],[-.104,p(.303),-.121],[-.023,p(.249),-.124],[.052,p(.181),-.073]],16760377,s,1)}a([.353,0,-.046],[.044,.091,.058],16742464),a([.386,0,-.043],[.02,.068,.036],9382192),a([.399,0,-.063],[.007,.043,.013],16749132);let f=e.length/10,b=3676216;for(let h of[-1,1]){let p=(v,E,y,d)=>[h*v,E,y,-.16*h,0,.94,d,3],u=(v,E,y,d)=>{let k=(w,z,T)=>{let[R,P]=v[w];return p(E+(R-E)*z,y+(P-y)*z,.023*z*z,T)};for(let w=0;w<v.length;w++){let z=(w+1)%v.length,T=p(E,y,0,16767801),R=k(w,.777,d),P=k(z,.777,d),M=k(w,1,b),A=k(z,1,b);n(T,R,P,R,M,A,R,A,P),w%2&&n(k(w,.34,b),k(w,.916,b),p(.006+h*R[0],R[1]-.006,R[2]+.002,b))}};u([[.004,.051],[.12,.146],[.228,.185],[.269,.159],[.246,.065],[.171,-.021],[.099,-.058],[.008,-.048]],.052,.034,16742176),u([[.005,-.025],[.175,-.017],[.191,-.073],[.166,-.143],[.132,-.139],[.113,-.18],[.046,-.131],[.007,-.053]],.069,-.064,16337441);for(let[v,E]of[[.215,.144],[.21,.101],[.181,.057],[.146,-.089]])n(p(v-.017,E-.009,.028,16771772),p(v+.012,E-.011,.028,16774091),p(v,E+.017,.028,16777163));n(p(0,.089,0,b),p(.019,.079,0,b),p(.076,.169,.031,b))}return a([0,0,.016],[.023,.119,.019],b,2,6),a([0,.099,.023],[.028,.028,.024],b,2,6),{trout:f,vertices:new Float32Array(e)}}var Zn=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 pigment;
layout(location=3) in float bone;
uniform vec4 eye;
uniform vec4 scene;
uniform vec4 wings;
uniform vec4 direction;
out vec3 paint;
out vec3 world;
out vec3 norm;

mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
  if(bone>=2.){
    vec3 p=pos;
    vec3 n=normalize(normal);
    if(bone==3.){
      mat2 stroke=rotate(sign(p.x)*wings.w);
      p.xz=stroke*p.xz;
      n.xz=stroke*n.xz;
    }
    mat2 tip=rotate(direction.x);
    mat2 bank=rotate(direction.y);
    mat2 look=rotate(direction.z);
    p.yz=tip*p.yz; n.yz=tip*n.yz;
    p.xz=bank*p.xz; n.xz=bank*n.xz;
    p.xy=look*p.xy; n.xy=look*n.xy;
    world=p+wings.xyz;
    norm=n;
    paint=pigment;
    // In the moonlight its markings catch the pale green of the valley.
    paint=mix(paint,vec3(pigment.b*.8,pigment.r,pigment.g+.36*pigment.r),scene.w);
    vec3 q=world-vec3(0,0,1.04);
    float back=dot(q.xy,vec2(-eye.y,eye.x));
    gl_Position=vec4(vec2(dot(q.xy,eye.xy),back*eye.w+q.z*eye.z)*scene.x,(back*eye.z-q.z*eye.w)*.1,1.);
    return;
  }
  float t=clamp((scene.z-.026)/1.069,0.,1.116);
  vec3 p=pos;
  vec3 n=normalize(normal);
  paint=pigment;
  float wave=37.3*t+8.7*p.x;
  float beat=sin(wave);
  if(bone==1.)p.z+=beat*.42*max(0.,abs(p.y)-.16);
  float u=max(.0,.126-p.x);
  // A kick of the tail travels down the spine, getting broader near the fork.
  p.y+=beat*.34*u*u;
  p.z+=u*u*(.11*sin(t*22.+6.8*p.x)-.16);
  n.xy=rotate(beat*u*1.19)*n.xy;
  float arc=4.55531*t;
  vec3 at=vec3(1.372+1.05*t+.96*sin(arc),
    -3.496-.413*sin(3.14159*t)+.863*min(1.,t*t),
    -1.146+1.218*t+9.46*t*(1.-t));
  float height=10.678-18.92*t;
  mat2 rise=rotate(atan(height,2.8));
  mat2 swivel=rotate(.08-3.24*smoothstep(.313,.548,t)-.48*smoothstep(.57,1.,t));
  mat2 roll=rotate(.12*beat-.042+.23*cos(t*7.38)+.29*(1.-smoothstep(.27,.54,t)));
  p.yz=roll*p.yz; n.yz=roll*n.yz;
  p.xz=rise*p.xz; n.xz=rise*n.xz;
  p.xy=swivel*p.xy; n.xy=swivel*n.xy;
  float extent=.38+.62*smoothstep(.002,.114,t);
  world=at+p*extent*1.04;
  norm=n;
  vec3 q=world-vec3(0,0,1.04);
  float back=dot(q.xy,vec2(-eye.y,eye.x));
  vec2 screen=vec2(dot(q.xy,eye.xy),back*eye.w+q.z*eye.z);
  gl_Position=vec4(screen*scene.x,(back*eye.z-q.z*eye.w)*.1,1.);
}`,Qn=`#version 300 es
precision highp float;
uniform vec4 eye;
uniform vec4 scene;
in vec3 norm;
in vec3 paint;
in vec3 world;
out vec4 color;
void main(){
  if(scene.z>.945&&world.z<.16&&world.y< -2.54)discard;
  vec3 view=vec3(eye.y*eye.z,-eye.x*eye.z,eye.w);
  vec3 flatN=normalize(cross(dFdx(world),dFdy(world)));
  vec3 n=normalize(mix(normalize(norm),flatN,.11));
  float face=abs(dot(n,view));
  float light=dot(n,normalize(vec3(-.41,-.67,.84)));
  vec3 tint=paint*(.67+.26*smoothstep(-.36,.06,light)+.18*smoothstep(.44,.91,light));
  tint+=vec3(.02,.115,.161)*max(0.,-n.z);
  float hot=clamp(dot(n,normalize(view+vec3(-.2,-.57,.83))),0.,1.);
  tint+=vec3(.32,.37,.25)*smoothstep(.958,.99,hot);
  tint+=vec3(.035,.08,.22)*scene.w*pow(1.-face,2.);
  tint+=.12*vec3(1.,.84,.31)*max(0.,n.z);
  // Dark contour with a facet of cool light on the scales inside it.
  tint=mix(tint,vec3(.25,.052,.17),.83*(1.-smoothstep(.18,.39,face)));
  color=vec4(tint,1.);
}`;async function sn(e,n){let r=await n(e,Zn,Qn),a=e.createVertexArray(),o=e.createBuffer(),i=e.getUniformLocation(r,"scene"),s=e.getUniformLocation(r,"eye"),c=e.getUniformLocation(r,"wings"),l=e.getUniformLocation(r,"direction"),{trout:f,vertices:b}=Kn();e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,b,e.STATIC_DRAW);for(let h=0;h<4;h++)e.enableVertexAttribArray(h),e.vertexAttribPointer(h,h===3?1:3,e.FLOAT,!1,40,h*12);return e.bindVertexArray(null),{draw(h,p,u,v,E,y,d){let{cos:k,sin:w,max:z,min:T}=Math,R=v%27,P=F=>F*F*(3-2*F),M=P(T(1,z(0,(R-3.37)/6.86))),A=P(T(1,z(0,(R-16.18)/5.74))),D=M-A,C=w(Math.PI*M),B=w(Math.PI*A),X=z(C,B),j=d<1.86?w(Math.PI*d/1.86)**2:0,I=z(T(1,X*5),j),re=v*27.3+w(v*1.6)+.32*w(v*4.6),oe=w(v*3.8),_=.42+.223*oe+.12*k(7.75*v),Q=_+I*(.52+.74*w(re)-_),se=-2.088+D*1.381-1.626*C+.696*B+X*.197*w(v*5.47)-j*.44,V=-2.435+.36*D-.141*C-.92*B+.27*X*k(v*3.047),W=.492+D*.978+1.286*C+B*.972+.195*X*oe+.032*I*w(re-.6)+j*.87,q=y>=.026&&y<1.207?0:f;e.bindVertexArray(a),e.useProgram(r),e.uniform4f(s,Math.cos(h),Math.sin(h),Math.cos(p),Math.sin(p)),e.uniform4f(i,2/u,v,y,E),e.uniform4f(c,se,V,W,Q),e.uniform4f(l,.69+.244*oe,.25*k(v*2.8)+.29*I,.287+.73*D+1.09*X*w(v*2.53),0),e.drawArrays(e.TRIANGLES,q,b.length/10-q),e.bindVertexArray(null)},dispose(){e.deleteProgram(r),e.deleteBuffer(o),e.deleteVertexArray(a)}}}var Jn=`#version 300 es
precision highp float;
uniform vec4 eye;
uniform vec4 moment;
out vec2 uv;
flat out vec2 slope;
void main(){
  // Match the four panes in cabin.py, including the exposed edges as
  // the camera turns. The chair and porch posts still occlude the glass.
  int i=gl_InstanceID;
  vec2 tile=vec2(i%2,i/2)*2.-1.;
  vec2 corner=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;
  slope=vec2(eye.y*eye.z,eye.w)/moment.z;
  uv=tile*vec2(.17,.2025)+corner*(vec2(.149,.182)+.01*abs(slope))+.015*slope;
  vec3 q=vec3(1.31+uv.x,-.922,.57+uv.y);
  float back=dot(vec2(-eye.y,eye.x),q.xy);
  vec2 p=vec2(dot(eye.xy,q.xy),back*eye.w+q.z*eye.z);
  gl_Position=vec4(p*moment.w,(back*eye.z-q.z*eye.w)*.1,1.);
}`,ea=`#version 300 es
precision highp float;
uniform vec4 moment;
in vec2 uv;
flat in vec2 slope;
out vec4 color;
float shape(vec2 p,vec2 size,float r,float f){
  return 1.-smoothstep(r-f,r+f,length(max(abs(p)-size+r,0.)));
}
void main(){
  // The face is a short way behind the two strokes of reflected sky.
  float t=moment.x;
  float pixel=max(length(dFdx(uv)),length(dFdy(uv)));
  float f=.004+.51*min(pixel,.03);
  vec2 p=uv-slope*.052;
  float up=smoothstep(.13,.73,t)-smoothstep(4.16,4.84,t);
  float lift=smoothstep(1.04,1.47,t)-smoothstep(3.96,4.53,t);
  float turn=smoothstep(1.55,2.1,t)-smoothstep(3.47,3.94,t);
  float nod=smoothstep(2.15,3.29,t)-smoothstep(3.36,3.88,t);
  float perk=1.-smoothstep(.0,.227,abs(t-3.08));
  p.y+=.698-.604*up-.226*lift-.023*(1.-smoothstep(.0,.218,abs(t-1.42)))+.018*nod;
  p.x-=.009-.012*turn;
  // Keep the shoulders steady while the head turns.
  float body=shape(p+vec2(.0,.359),vec2(.179,.289),.174,f);
  vec2 arm=mat2(.947,-.32,.32,.947)*(vec2(abs(p.x),p.y)-vec2(.152,-.232));
  float paws=shape(arm,vec2(.067,.091),.065,f);
  float a=.042-.155*turn+.054*nod;
  p=mat2(1.,a,-a,1.)*p;
  vec2 r=vec2(abs(p.x),p.y);
  vec2 ear=mat2(.888,.459,-.459,.888)*(r-vec2(.179,.136+.016*perk*sign(p.x)));
  float ears=shape(ear,vec2(.058,.077),.034,f);
  float head=shape(p,vec2(.246,.17),.144,f);
  float shadow=max(max(ears,head),max(paws,body));
  vec3 ink=mix(vec3(.511,.129,.206),vec3(.883,.297,.286),max(paws,ears));
  ink*=.68+.32*smoothstep(-.067,.028,arm.y);
  ink*=1.-.33*shape(ear,vec2(.033,.051),.018,f);
  float rim=smoothstep(.103,.173,length(p*vec2(.695,1.)));
  vec3 rose=mix(vec3(.699,.178,.234),vec3(.99,.511,.434),smoothstep(-.165,.127,p.y));
  rose*=1.-.12*rim;
  float cheek=shape(r-vec2(.172,-.031),vec2(.033,.019),.018,f);
  vec2 nose=p+vec2(.049+.012*turn+.013*slope.x,.042+.009*nod);
  float snout=shape(nose,vec2(.082,.058),.051,f);
  ink=mix(ink,mix(rose,vec3(.893,.226,.264),max(cheek,snout)),head);
  float blink=1.-smoothstep(.023,.133,abs(t-3.33));
  vec2 q=p+vec2(.017+.013*turn,-.026+.006*nod);
  q.x-=sign(q.x)*.119;
  float eyes=shape(q,vec2(.024,.032-.023*blink),.021-.013*blink,f);
  float dots=shape(vec2(abs(nose.x)-.03,nose.y),vec2(.013,.021),.013,f);
  ink=mix(ink,vec3(.192,.032,.126),max(eyes,dots));
  ink+=vec3(.815,.713,.52)*(1.-blink)*(1.-smoothstep(.0,.01+f,length(q-vec2(-.009,.012))));
  float cover=.843*smoothstep(.72,.98,moment.y)*smoothstep(.39,.78,moment.z);
  // Leave two streaks of sky reflected in the upper panes.
  float x=uv.x-sign(uv.x)*.17;
  float stripe=uv.y-.2025-1.04*x;
  float edge=max(abs(x)-.129,abs(uv.y-.212)-.148);
  float stroke=min(abs(stripe-.096)-.05,abs(stripe+.004)-.019);
  cover*=.82+.18*smoothstep(-f,f,max(edge,stroke));
  color=vec4(ink,cover*shadow);
}`;function cn(e,n){let r=!1,a=!1,o=null,i,s;async function c(){r=!0;let l=await n(e,Jn,ea);if(a){e.deleteProgram(l);return}i=e.getUniformLocation(l,"eye"),s=e.getUniformLocation(l,"moment"),o=l}return{draw(l,f,b,h,p){let u=h%27-7;if(u<=-1||u>=4.9||(r||c().catch(()=>{}),!o||u<0||p<.72))return;let v=Math.cos(l),E=Math.cos(f),y=v*E;y<.39||(e.useProgram(o),e.uniform4f(i,v,Math.sin(l),E,Math.sin(f)),e.uniform4f(s,u,p,y,2/b),e.depthMask(!1),e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,4),e.disable(e.BLEND),e.depthMask(!0))},dispose(){a=!0,e.deleteProgram(o)}}}var Me=Math.PI*2,je=-15*Math.PI/180,He=17.5*Math.PI/180,ot=8.95,lo={grove:[-1.08,-2.16,.68],slime:[-2.97,-1,.75],basket:[2.81,-1.28,.56],peg:[0,1.89,1.98],arcade:[-1.62,-1.43,1.37],studio:[0,-1.13,1.57],computer:[-.52,2.147,1.136],water:[1.43,-3.25,-.97],signal:[-1.92,.6,4.1],mail:[-3.049,.692,1.366]};function vt([e,n,r],a,o,i=ot){let s=Math.cos(a),c=Math.sin(a),l=s*n-c*e;return{x:.5+(s*e+c*n)/i,y:.5-(Math.sin(o)*l+Math.cos(o)*(r-1.04))/i,depth:-l*Math.cos(o)+(r-1.04)*Math.sin(o)}}var ta=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 uv;
layout(location=2) in vec3 normal;
layout(location=3) in float part;
layout(location=4) in float gloss;
uniform vec4 eye;
uniform float time;
uniform float cue[12];
uniform vec4 hops[2];
uniform bool liveSpring;
uniform vec4 shot;
uniform vec2 rotation;
uniform float zoom;
centroid out vec2 st;
out vec3 norm;
out vec3 point;
out vec3 rest;
flat out int material;
flat out float group;
out float highlight;
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float pegX(int j){
  return j==0?-.155:j==1?-.074:j==2?.006:j==3?-.074:j==4?-.155:j==5?-.236:-.164;
}
void main(){
  vec3 p=position/4096.;
  vec3 n=normal;
  material=int(part)>>3;
  int id=int(part)&7;
  // The original short pieces are baked lighting guides, and also serve
  // as a fallback on devices that cannot compile the extra programs.
  if(liveSpring&&(id==1||id==2)){gl_Position=vec4(2.,2.,2.,1.);return;}
  rest=p;
  ${on}
  float t=cue[10];
  // The little owl starts under the crease of the crown. Separate shoulder
  // hinges let the wings brake its hop before the bird tilts its head.
  if(material>=20&&material<=22){
    if(t>=2.72){gl_Position=vec4(2.,2.,2.,1.);return;}
    p.z-=6.24;
    float outOfHat=smoothstep(.053,.322,t)*(1.-smoothstep(2.35,2.72,t));
    float hop=sin(clamp((t-.14)/.412,0.,1.)*3.14159);
    if(material==22){
      float blink=1.-smoothstep(.0,.083,min(abs(t-.826),abs(t-1.979)));
      p.z=mix(p.z,.617+.83*pow(abs(abs(p.x)-.172),2.),.887*blink);
    }
    if(material==21){
      float side=sign(p.x);
      vec2 joint=vec2(side*.259,.398);
      float flap=.5+.5*sin(37.*t);
      mat2 wing=turn(side*(.26+1.32*flap)*max(hop,smoothstep(2.08,2.51,t)));
      p.xz=joint+wing*(p.xz-joint);
      n.xz=wing*n.xz;
    }
    float head=smoothstep(.378,.51,p.z);
    float tip=-.193+.387*smoothstep(.83,1.17,t)-.179*smoothstep(1.81,2.06,t);
    mat2 lean=turn(tip*head);
    p.xz=lean*(p.xz-vec2(0.,.456))+vec2(0.,.456);
    n.xz=lean*n.xz;
    mat2 look=mat2(eye.x,eye.y,-eye.y,eye.x)*turn(.69*(1.-outOfHat)-.22*head*sin(3.89*t));
    p.xy=look*p.xy;n.xy=look*n.xy;
    p.z*=1.+.057*cos(t*17.)*(1.-smoothstep(.33,1.1,t))+.024*sin(6.*t);
    p.z+=2.62+1.283*outOfHat+.346*hop;
  }
  ${rn}
  if(material==26 && t<.68){
    mat2 nod=turn(.21*sin(23.*t)*(1.-smoothstep(.02,.68,t)));
    vec2 base=vec2(-1.653,3.296);
    p.xz=base+nod*(p.xz-base);
    n.xz=nod*n.xz;
  }
  if(material==23){
    t=cue[8];
    float beat=t<1.62?abs(sin(8.72*t))*(1.-smoothstep(.9,1.62,t)):0.;
    vec3 centre=vec3(-.16,2.192,1.178);
    p=centre+(p-centre)*(1.+beat*.413);
    p.y+=.151*beat;
  }
  if(material==24 && cue[9]<1.48){
    t=cue[9];
    float stepTime=(t-.22)/.19;
    int j=int(floor(clamp(stepTime,0.,4.999)));
    float f=clamp(stepTime-float(j),0.,1.);
    vec3 ball=vec3(mix(pegX(j),pegX(j+1),f),1.967,
      2.363-.145*(float(j)+f)+.082*4.*f*(1.-f));
    vec3 origin=vec3(-.164,1.948,2.076);
    float bounce=smoothstep(.0,.22,t)*(1.-smoothstep(1.17,1.48,t));
    p+=(ball-origin)*bounce;
    p.y+=.079*sin(3.14159*clamp((t-1.17)/.31,0.,1.));
  }
  if(material==19&&id==0){
    float breeze=.014*sin(time*2.28+1.91*p.x)+.011*sin(time*4.+2.2*p.y);
    p.x+=breeze*smoothstep(.12,.53,p.z);
  }
  // A gust reaches the western tree first, travels across the roof, and
  // lifts the lightest tips. Anchored stems and rigid props stay put.
  float wind=time*.94-.665*p.x-.183*p.y;
  float sway=.41+.48*sin(wind)+.23*sin(2.71*wind+.69*p.z)+.12*sin(time*4.23+p.z);
  if(id==0&&material==9){
    float bend=.108*smoothstep(.38,4.7,p.z)+.092*smoothstep(.09,1.17,-p.z);
    p.xy+=vec2(.86,.42)*bend*sway;
    p.y+=.026*sin(3.42*wind+p.z*2.3)*smoothstep(.087,1.19,abs(p.z));
    p.z+=.021*max(0.,-p.z)*sin(time*2.04+p.x*2.);
  }
  t=cue[id];
  float joy=max(0.,1.-t);
  float leap=joy*abs(sin(t*6.28318));
  if(id==1) {
    float fall=smoothstep(.07,1.96,-p.z);
    float ripple=sin(time*4.64+4.1*p.z+3.3*p.y+p.x*7.8);
    p.z+=.009*ripple+.078*fall*sin(6.25*time+3.36*p.z+p.x*12.3);
    p.x+=.013*ripple+leap*(.03+.13*fall)*sin(p.z*7.+6.*t);
    p.y+=.014*fall*ripple;
  } else if(id==2) {
    float q=p.z-4.27;
    p.x+=.18*q*sin(1.8*time-4.*q);
    p.z+=.079*q*sin(time*1.7+q*3.);
  } else if(id==3) {
    p.z+=.02*leap;
  } else if(id==6 || id==7) {
    vec3 base=id==6?vec3(-1.079,-2.161,.105):vec3(-2.974,-.996,.456);
    p-=base;
    vec4 move=id==6?hops[0]:hops[1];
    // Fold the eyes and their catchlights together, leaving the cheeks
    // and smile in place. Face coordinates are local to friends.py.
    if(material==14){
      float a=id==6?.022:.689;
      float r=id==6?.425:.361;
      vec2 f=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
      float lid=id==6?.526:.222;
      vec3 local=vec3(abs(f.x),f.y,p.z-lid)/r;
      if(length(local-vec3(.493,-.922,0.))<.164){
        float tick=mod(time+(id==6?2.78:1.42),id==6?5.49:4.73);
        float blink=1.-smoothstep(.015,.124,abs(tick-.28));
        if(id==6)blink=max(blink,1.-smoothstep(.019,.1,abs(tick-.588)));
        p.z=mix(p.z,lid+.013*f.x,.94*blink);
      }
    }
    if(id==6){
      if(material==13){
        float side=sign(p.x);
        vec2 joint=vec2(.389*side,.491);
        mat2 arms=turn(side*move.w);
        p.xz=arms*(p.xz-joint)+joint;
        n.xz=arms*n.xz;
      }
      float leaf=smoothstep(.86,1.42,p.z);
      p.x+=leaf*(.065*sway+.107*move.w);
      p.z+=leaf*(.026*sin(4.4*time+3.7*p.x)+.096*p.x*sin(time*3.75)+.167*move.w*p.x);
    }else{
      float top=smoothstep(.32,.703,p.z);
      p.x+=top*(.032*sway+.17*move.w);
      p.z+=.097*top*move.w*move.w;
    }
    float breathe=sin(time*(id==6?2.1:3.2)+float(id))*.015;
    vec3 shape=vec3(vec2(1.-.48*breathe+move.y*.684),1.+breathe-move.y);
    p*=shape;
    n/=shape;
    mat2 tilt=turn(move.z);
    p.xz=tilt*p.xz;
    n.xz=tilt*n.xz;
    p.z+=move.x;
    p+=base;
  }
  ${Zo}
  vec3 q=p-vec3(0,0,1.04);
  vec2 r=vec2(dot(eye.xy,q.xy),dot(vec2(-eye.y,eye.x),q.xy));
  gl_Position=vec4(r.x*zoom,(r.y*eye.w+q.z*eye.z)*zoom,(r.y*eye.z-q.z*eye.w)/10.,1.);
  st=vec2(uv.x,1.-uv.y);
  norm=n;point=p;group=float(id);highlight=gloss;
}`;function ln(e,n,r){let a=e.createShader(n);if(!a)throw Error("WebGL is unavailable");return e.shaderSource(a,r),e.compileShader(a),a}async function oa(e,n){let r,a,o=new Promise(c=>{a=c}),i=()=>{r?.terminate(),r=void 0,a(null)},s=0;try{try{r=new Worker("/studio-preview/assets/decode-4MBTEUGO.js",{type:"module",name:"Island geometry"}),r.onmessage=f=>a(f.data),r.onerror=f=>{f.preventDefault(),i()},r.onmessageerror=i,n?.addEventListener("abort",i,{once:!0})}catch{i()}let c=await fetch(e,{signal:n});if(!c.ok||!c.body)throw Error("Island geometry unavailable");let l=await new Response(c.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(r){s=window.setTimeout(i,1800);try{r.postMessage(l)}catch{i()}let f=await o;if(f)return f}return n?.throwIfAborted(),Jo(l)}finally{window.clearTimeout(s),r?.terminate(),n?.removeEventListener("abort",i)}}async function co(e){let n=new Image;return n.decoding="async",n.src=e,await n.decode(),n}async function so(e,n,r,a="atlas"){async function o(){let s=n+a+".avif";if(typeof createImageBitmap!="function")return co(s);let c=await fetch(s,{signal:r});if(!c.ok)throw Error("Lightmap unavailable");return createImageBitmap(await c.blob())}let i=await o().catch(()=>(r?.throwIfAborted(),co(n+a+".webp")));try{if(r?.aborted||e.isContextLost())return null;let s=e.createTexture();return s?(e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),e.generateMipmap(e.TEXTURE_2D),s):null}finally{"close"in i&&i.close()}}async function mn(e,n=le+"/island/",r,a=!1){let o=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power",premultipliedAlpha:!0});if(!o||typeof DecompressionStream>"u")return null;let i=(S,G,H)=>na(S,G,H,r),[s,c,l,f,b,h]=await Promise.all([oa(n+"island.bbz",r).catch(()=>null),so(o,n,r,a?"night":"atlas").catch(()=>null),i(o,ta,en).catch(()=>null),sn(o,i).catch(()=>null),an(o,i).catch(()=>null),tn(o,i).catch(()=>null)]);if(r?.aborted||o.isContextLost())return null;if(!s||!c||!l)return o.deleteTexture(c),o.deleteProgram(l),f?.dispose(),b?.dispose(),h?.dispose(),null;let p=l,u=h,v=a?null:c,{count:E,attributes:y,indices:d}=s;o.useProgram(p),o.uniform1i(o.getUniformLocation(p,"liveSpring"),b?1:0);let k=o.getUniformLocation(p,"outline");o.uniform1i(k,u?1:0);let w=o.createBuffer(),z=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,w),o.bufferData(o.ARRAY_BUFFER,y,o.STATIC_DRAW);let T=(S,G,H,ae,ie)=>{o.enableVertexAttribArray(S),o.vertexAttribPointer(S,G,H,ae,0,E*ie)};T(0,3,o.SHORT,!1,0),T(1,2,o.UNSIGNED_SHORT,!0,6),T(2,3,o.BYTE,!0,10),T(3,1,o.UNSIGNED_BYTE,!1,13),T(4,1,o.UNSIGNED_BYTE,!0,14),o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,z),o.bufferData(o.ELEMENT_ARRAY_BUFFER,d,o.STATIC_DRAW),o.enable(o.DEPTH_TEST),o.clearColor(0,0,0,0);let R=o.getUniformLocation(p,"eye"),P=o.getUniformLocation(p,"time"),M=o.getUniformLocation(p,"cue[0]"),A=o.getUniformLocation(p,"zoom"),D=o.getUniformLocation(p,"hops[0]"),C=new Float32Array(12),B=new Float32Array(8),X=o.getUniformLocation(p,"shot"),j=o.getUniformLocation(p,"rotation"),I=o.getUniformLocation(p,"lamplight"),re=o.getUniformLocation(p,"dusk"),oe=d.length,_=a?c:null,Q,se,V=cn(o,i),W=null;if(_)try{W=fn(o)}catch{}let q,F=!1,Y;return{async loadDay(){return F?!1:v?!0:(Q??=so(o,n,r).then(S=>!S||F?(o.deleteTexture(S),!1):(v=S,!0)).finally(()=>{Q=void 0}),Q)},async loadNight(){return _?!0:F?!1:(se??=so(o,n,r,"night").then(S=>{if(!S||F)return o.deleteTexture(S),!1;_=S;try{W=fn(o)}catch{}return!0}).finally(()=>{se=void 0}),se)},hasPins:()=>!!q,async loadPins(){if(!(q||F))return Y??=co(le+"/images/pins.webp").then(S=>{!F&&!o.isContextLost()&&(q=ra(o,S))}).finally(()=>{Y=void 0}),Y},draw(S,G,H,ae,ie,$,ce=0,ne=0,J=-1,K,Z){o.useProgram(p),_&&ne>0&&(o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,_),o.activeTexture(o.TEXTURE0)),o.uniform1i(I,_&&ne>0?1:0),o.uniform1f(re,_?ne:0),o.bindTexture(o.TEXTURE_2D,v??_);let he=e.width,Ie=e.height,Se=(Ie-he)/2;if(o.viewport(0,Se,he,he),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT),o.uniform4f(R,Math.cos(S),Math.sin(S),Math.cos(G),Math.sin(G)),o.uniform1f(P,ae),Z)for(let Re=0;Re<C.length;Re++)C[Re]=Math.min(4,Math.max(0,ae-Z[Re]));else C.fill(4),ie>0&&(C[ie]=$);if(o.uniform1fv(M,C),Go(B,C[6],C[7]),o.uniform4fv(D,B),C[5]<=Ue){let{x:Re,y:Pt,z:bt,backspin:it,squash:gt}=Ko(C[5]);o.uniform4f(X,Re,Pt,bt,gt),o.uniform2f(j,Math.cos(it),Math.sin(it))}o.uniform1f(A,2/H),o.drawElements(o.TRIANGLES,oe,o.UNSIGNED_INT,0),u&&!u.draw(he,he,Se)&&(u.dispose(),u=null,o.useProgram(p),o.uniform1i(k,0),o.bindTexture(o.TEXTURE_2D,v??_),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT),o.drawElements(o.TRIANGLES,oe,o.UNSIGNED_INT,0)),f?.draw(S,G,H,ae,ne,C[1],C[6]),b?.draw(S,G,H,ae,ne,C[1],he,Ie),ce&&q&&q.draw(S,G,H,ce,J,ae,K),ne>0&&_&&(V.draw(S,G,H,ae,ne),W?.draw(S,G,H,ae,ne))},dispose(){F=!0,u?.dispose(),f?.dispose(),b?.dispose(),q?.dispose(),V.dispose(),W?.dispose(),o.deleteTexture(_),o.deleteTexture(v),o.deleteBuffer(w),o.deleteBuffer(z),o.deleteProgram(p)}}}function pn(e,n,r){let a=e.createProgram();if(!a)throw Error("The graphics context is unavailable");let o=ln(e,e.VERTEX_SHADER,n),i=ln(e,e.FRAGMENT_SHADER,r);return e.attachShader(a,o),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(o),e.deleteShader(i),a}function dn(e,n){if(e.getProgramParameter(n,e.LINK_STATUS))return n;let r=e.getProgramInfoLog(n);throw e.deleteProgram(n),Error(r||"Shader program failed")}function un(e,n,r){return dn(e,pn(e,n,r))}async function na(e,n,r,a){let o=e.getExtension("KHR_parallel_shader_compile");a?.throwIfAborted();let i=pn(e,n,r),s=performance.now()+3e3;o||e.flush();do if(await new Promise(c=>setTimeout(c,16)),a?.throwIfAborted(),e.isContextLost())throw Error("Island context lost");while(o&&performance.now()<s&&!e.getProgramParameter(i,o.COMPLETION_STATUS_KHR));return dn(e,i)}var aa=Array.from({length:4},(e,n)=>{let r=(n-1.5)*.367-.16,a=Math.cos(r),o=Math.sin(r),i=Math.hypot(o*.794,a),s=o*.794/i,c=-a/i;return{nx:s,ny:c,at:[1.819*o+.031*s,.025-1.451*a+.031*c,3.513]}});function hn(e,n,r,a){let o=Math.cos(n),i=Math.sin(n),s=1,c=1,l=0,f=0;for(let[b,{nx:h,ny:p,at:u}]of aa.entries()){let v=h*i-p*o;if(!(e&1<<b)||v<.16)continue;let{x:E,y}=vt(u,n,r,a),d=(.11+.23*v)/a;s=Math.min(s,E-d),l=Math.max(l,E+d),c=Math.min(c,y-.35/a),f=Math.max(f,y+.35/a)}if(!(l<s))return{x:(s+l)/2,y:(c+f)/2,width:l-s,height:f-c}}function ra(e,n){let r=un(e,`#version 300 es
precision highp float;
uniform vec4 eye;
uniform int mask;
uniform vec4 landing;
uniform float zoom;
out vec2 uv;
out float shade;
void main(){
  int pin=gl_InstanceID;
  vec2 st=vec2(gl_VertexID%2, gl_VertexID/2);
  float a=(float(pin)-1.5)*.367-.16;
  vec2 normal=normalize(vec2(sin(a)*.794,-cos(a)));
  vec2 tangent=vec2(-normal.y,normal.x);
  vec3 q=vec3(1.819*sin(a),.025-1.451*cos(a),3.513-1.04);
  q.xy+=tangent*.585*(st.x-.5)+normal*.031;
  q.z+=.585*(st.y-.5);
  q.xy-=normal*(st.y-.5)*.107;
  float lambert=dot(normal,vec2(eye.y,-eye.x));
  // A new pin travels from its own prop to the crown. Lift the front
  // three out past the curled brim. The fourth sails over from the back.
  float left=landing[pin];
  if(left>0.){
    float t=clamp(1.-left/.83,0.,1.);
    if(t<=0.){gl_Position=vec4(2.,2.,0.,1.);return;}
    vec3 start=pin==0?vec3(-1.079,-2.32,.32):pin==1?vec3(3.043,-1.,.53):
      pin==2?vec3(-2.974,-1.,-.012):vec3(-.164,2.17,.68);
    float arc=4.*t*(1.-t);
    float aim=smoothstep(.16,1.,t);
    float land=smoothstep(.61,1.,t);
    vec3 mid=vec3(1.819*sin(a),.025-1.451*cos(a),3.513-1.04);
    vec3 flight=mix(start,mid,aim);
    vec3 bow=pin==0?vec3(-.53,-1.52,1.65):pin==1?vec3(.27,-1.76,1.69):
      pin==2?vec3(-.24,-2.03,1.93):vec3(-.54,1.42,2.32);
    flight+=bow*arc;
    vec2 spin=vec2(cos(1.29*t-.8),sin(1.29*t-.8));
    vec2 bill=mat2(spin,vec2(-spin.y,spin.x))*(st-.5);
    bill*=smoothstep(0.,.17,t)*(.61+.41*arc);
    vec3 right=vec3(eye.xy,0.),up=vec3(-eye.y*eye.w,eye.x*eye.w,eye.z);
    vec3 chip=bill.x*right+bill.y*up;
    q=flight+mix(chip,q-mid,land);
    lambert=mix(1.+.15*arc,lambert,land);
  }
  vec2 r=vec2(dot(eye.xy,q.xy),dot(vec2(-eye.y,eye.x),q.xy));
  if((mask&(1<<pin))==0||lambert<=.05)r.x=90.;
  gl_Position=vec4(r.x*zoom,(r.y*eye.w+q.z*eye.z)*zoom,(r.y*eye.z-q.z*eye.w)/10.,1.);
  uv=vec2((float(pin)+st.x)*.25,1.-st.y);
  shade=.71+.31*lambert;
}`,`#version 300 es
precision highp float;
in vec2 uv;
in float shade;
uniform sampler2D badges;
uniform float sweep;
out vec4 color;
void main(){
  vec4 pixel=texture(badges,uv);
  if(pixel.a<.05)discard;
  vec2 p=vec2(fract(uv.x*4.),uv.y);
  float glint=1.-smoothstep(0.,.26,length(p-vec2(.26,.18)));
  // A single sliver of afternoon light rolls across the four enamel faces.
  float d=uv.x+.071*(uv.y-.5)-sweep;
  float flash=.56*(1.-smoothstep(.0,.068,abs(d)))+.25*(1.-smoothstep(.0,.016,abs(d+.089)));
  vec3 enamel=pixel.rgb*shade+vec3(.17,.13,.09)*glint;
  color=vec4(enamel+vec3(1.,.91,.7)*flash*(.4+.9*pixel.g),pixel.a);
}`),a=e.createTexture();e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),e.generateMipmap(e.TEXTURE_2D);let o=e.getUniformLocation(r,"eye"),i=e.getUniformLocation(r,"mask"),s=e.getUniformLocation(r,"zoom"),c=e.getUniformLocation(r,"sweep"),l=e.getUniformLocation(r,"landing");return{draw(f,b,h,p,u,v,E){e.useProgram(r),e.bindTexture(e.TEXTURE_2D,a),e.uniform4f(o,Math.cos(f),Math.sin(f),Math.cos(b),Math.sin(b)),e.uniform1i(i,p),e.uniform1f(c,u),E?e.uniform4f(l,E[0]-v,E[1]-v,E[2]-v,E[3]-v):e.uniform4f(l,0,0,0,0),e.uniform1f(s,2/h),e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,4),e.disable(e.BLEND)},dispose(){e.deleteTexture(a),e.deleteProgram(r)}}}function fn(e){let n=un(e,`#version 300 es
precision highp float;
uniform vec4 eye;
uniform float time;
uniform float zoom;
uniform float dusk;
out vec2 uv;
flat out vec4 glow;
float seed(float i){return fract(441.43*sin(i*39.14+24.32));}
void main(){
  int i=gl_InstanceID;
  float u=float(i);
  float side=i%2==0?-1.:1.;
  vec3 p;
  float size;
  glow=vec4(1.,.49,.085,.23+.019*sin(time*3.14+u*8.));
  if(i<2){
    p=vec3(.633*side,-1.155,1.83);
    size=.99;
  }else if(i<8){
    if(i<4)p=vec3(1.31*side,-.943,1.61);
    else if(i<6)p=vec3(1.31*side,1.776,1.67);
    else p=vec3(2.409*side,.477,1.64);
    glow.a=.125+.012*sin(time*1.8+side);
    size=1.61;
  }else if(i<11){
    p=vec3(1.42,-3.405,-.28-(u-8.)*.87);
    glow=vec4(.12,.67,1.,.136+.035*cos(2.1*time-u*3.3));
    size=1.69;
  }else if(i>=38){
    // The blue gooseneck over the hoop, then the seven lights over
    // the mailbox. Bring the glow just in front of each glass surface.
    if(i==38){
      p=vec3(2.714,-1.206,2.123);
      size=1.02;
      glow=vec4(1.,.635,.149,.417);
    }else{
      float k=(2.*(u-39.)+1.)/14.;
      p=vec3(-2.636+.112*k,1.548-2.443*k,2.349-.154*sin(3.14159*k)+.01*k);
      p+=vec3(eye.y*eye.z,-eye.x*eye.z,eye.w)*.092;
      size=.529;
      glow=vec4(1.,.563,.116,.37+.054*sin(time*2.65+1.18*u));
    }
  }else{
    float phase=seed(u+87.)*6.2832;
    float a=seed(u)*6.2832+sin(.39*time+phase)*.16;
    float r=3.12+seed(u+19.)*.88+.11*cos(time*.36+u);
    p=vec3(r*sin(a),-r*cos(a),.3+1.84*seed(u+25.)+.19*sin(time*1.3+phase));
    float l=smoothstep(.08,1.,.5+.5*sin(phase+time*(1.55+seed(u+54.))));
    size=.22+.18*seed(u+114.);
    glow=vec4(1.,.88,.26,l);
  }
  float arrival=.235+.412*seed(u+31.);
  if(i<8||i>=38)glow.a*=smoothstep(arrival,arrival+.124,dusk)+.79*exp(-61.*abs(dusk-arrival-.13));
  uv=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;
  vec3 q=p-vec3(0.,0.,1.04);
  vec2 r=vec2(dot(eye.xy,q.xy),dot(vec2(-eye.y,eye.x),q.xy));
  vec2 at=vec2(r.x,r.y*eye.w+q.z*eye.z)+uv*size*.5;
  gl_Position=vec4(at*zoom,(r.y*eye.z-q.z*eye.w)/10.,1.);
}`,`#version 300 es
precision mediump float;
uniform highp float dusk;
in vec2 uv;
flat in vec4 glow;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float falloff=exp(-4.9*d);
  float power=(falloff*.48+exp(-49.*d)*.84)*glow.a*dusk;
  color=vec4(glow.rgb*power,power*.76);
}`),r=e.getUniformLocation(n,"eye"),a=e.getUniformLocation(n,"zoom"),o=e.getUniformLocation(n,"time"),i=e.getUniformLocation(n,"dusk");return{draw(s,c,l,f,b){e.useProgram(n),e.uniform4f(r,Math.cos(s),Math.sin(s),Math.cos(c),Math.sin(c)),e.uniform1f(o,f),e.uniform1f(i,b),e.uniform1f(a,2/l),e.depthMask(!1),e.enable(e.BLEND),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_COLOR,e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,46),e.disable(e.BLEND),e.depthMask(!0)},dispose(){e.deleteProgram(n)}}}function vn(e=!1){let n=document.querySelector(".beyond");if(!n)return;e&&n.classList.add("small-prints"),ia(n);let r=()=>n.parentElement.classList.contains("retro"),a=n.querySelector("[data-lake]"),o=n.querySelector(".cloudbank"),i=Array.from(n.querySelectorAll("[data-woods]")),s=S=>e?Math.round(790/(devicePixelRatio||1))+"px":S.replace("(scripting: enabled) 1px, ",""),c=typeof IntersectionObserver=="function";function l(){let S=c&&we()?i:[a,...i,o];if(!r())for(let G of S)G.sizes=s(G.sizes);n?.classList.add("by-lake")}if(!c){document.querySelector(".studio-peek")?.classList.add("dressed"),l();return}sa();let f=n.querySelector(".moon-mist"),b=()=>{!r()&&we()&&!f.src&&(f.sizes=s("(max-width: 600px) 700px, 100vw"),f.srcset=le+"/images/passage-night-small.webp 846w, "+le+"/images/passage-night.webp 1944w",f.src=le+"/images/passage-night.webp",f.decode().then(()=>{f.hidden=!1}).catch(()=>{f.removeAttribute("srcset"),f.removeAttribute("src"),o.sizes=s(o.sizes)}))};b();let h=n.querySelector(".lake-night"),p=n.querySelector(".waterline"),u=p.getContext("2d"),{width:v,height:E}=p,y=!1,d=!1,k=0,w=0,z=2.7,T=()=>{y||(y=!0,l()),!r()&&we()&&!h.src&&(h.sizes=s(a.sizes),h.srcset=le+"/images/valley-stars-small.webp 912w, "+le+"/images/valley-stars.webp 1774w",h.src=le+"/images/valley-stars.webp",h.decode().then(()=>{h.hidden=!1}).catch(()=>{h.removeAttribute("srcset"),h.removeAttribute("src"),a.sizes=s(a.sizes)}))};window.addEventListener("bbp:hour",()=>{b(),y&&!we()&&l(),(d||y)&&T(),oe()}),window.addEventListener("bbp:view",()=>{b(),y&&!r()&&(l(),T()),oe(),j()});let R=document.querySelector('.actions a[href="#games"]');R?.addEventListener("pointerenter",T,{once:!0}),R?.addEventListener("focus",T,{once:!0}),R?.addEventListener("click",T,{once:!0});let P=Array.from(document.querySelectorAll("dialog")),M=()=>d&&!document.hidden&&!P.some(S=>S.open),A=n.querySelector(".trestle"),D=n.querySelector(".freight"),C=0,B=0,X=NaN;function j(){!C&&r()&&M()&&(C=requestAnimationFrame(I))}function I(S){if(C=0,!r()||!M()||te()){D.style.removeProperty("transform"),X=NaN;return}let G=A.getBoundingClientRect(),H=D.offsetWidth,ae=Math.min(1,Math.max(0,.5+(.51-G.top/innerHeight)*1.12)),ie=(H+G.width)*ae-H;!Number.isFinite(X)||S-B>250?X=ie:X+=(ie-X)*(1-Math.exp((B-S)/89)),B=S,D.style.transform="translate3d("+Math.round(X)+"px,0,0)",Math.abs(ie-X)>.65&&j()}window.addEventListener("scroll",j,{passive:!0}),window.addEventListener("resize",j),Oe(j),document.addEventListener("visibilitychange",j),document.addEventListener("close",j,!0),new IntersectionObserver(([S])=>{d=!!S?.isIntersecting,n.classList.toggle("alongshore",d),d?(oe(),j()):X=NaN},{rootMargin:"12% 0px -1px"}).observe(n.querySelector(".through-cloud"));function oe(){!u||w||!M()||r()||(k=0,w=requestAnimationFrame(Y))}let _=new IntersectionObserver(([S])=>{S?.isIntersecting&&(T(),_.disconnect())},{rootMargin:"-1px 0px"});_.observe(n),Oe(oe),document.addEventListener("visibilitychange",oe),document.addEventListener("close",oe,!0);let{sin:Q,cos:se,abs:V,max:W,min:q}=Math,F=Array.from({length:105},(S,G)=>{let H=Q(57.126*G+.71)*100.94;return H-Math.floor(H)});function Y(S){if(w=0,!u||!M()||r())return;if(!te()){if(w=requestAnimationFrame(Y),k&&S-k<50)return;z+=q(.085,k?(S-k)*.001:0)}k=S,u.clearRect(0,0,v,E);let H=z,ae=we();u.fillStyle=ae?"#b2eeff":"#fff4ae",F.forEach(($,ce)=>{let ne=.522+$*.214,J=(.529+Q(ce*8.323)*(.005+$*.074))*v+Q(H*.86+ce)*5,K=W(0,Q(2.1*H+.463*ce)*se(H*1.703+51.813*ce));if(K<.19)return;let Z=.6+K*(3+$*5+4*V(se(ce*12.6)));u.globalAlpha=(.62+.19*$)*K,u.beginPath(),u.ellipse(J,ne*E+Q(H*1.62+ce),Z,.45+$*.713,0,0,6.29),u.fill()});let ie=H%30/23.5;if(ie<=1){u.fillStyle=ae?"#111435":"#3d224e",u.globalAlpha=q(1,ie*13,(1-ie)*13)*.82;for(let $=0;$<7;$++){let ne=($?$%2?1:-1:0)*Math.ceil($/2),J=v*(.369+.311*ie)-V(ne)*11-$*1.5,K=E*(.467+.018*Q(H*.367))+ne*4.1+.84*se(H*1.61-$),Z=1.61+3.12*Q(H*7.31+$*5.66);u.beginPath(),u.moveTo(J-6.96,K-Z*.62),u.quadraticCurveTo(J-3,K-Z-1.5,J,K-.54),u.quadraticCurveTo(J+2,K-Z-1,J+7,K-Z*.664),u.quadraticCurveTo(J+3,K-Z+.93,J,K+1.62),u.quadraticCurveTo(J-2,K-Z+.62,J-6.96,K-Z*.62),u.fill()}}u.globalAlpha=1}}function ia(e){let n=e.querySelector("[data-library]"),r=n?.querySelector(".keyring"),a=r?.querySelector(".enamel");if(!n||!r||!a)return;let o=n.querySelector(".pick-bird i"),i,s,c,l=()=>{i?.cancel(),s?.cancel(),c?.cancel()};function f(b,h=!1){if(te()||!r||!a)return;l();let p=b*(innerWidth>920?.66:1),u=[0,1,-.61,.345,-.188,.096,-.038,0];i=r.animate(u.map((v,E)=>({transform:"rotate("+p*v+"deg)",offset:E===0?0:(E-.5)/6.5,easing:E?"ease-in-out":"ease-out"})),{duration:1260}),h&&(c=o?.animate([{transform:"scale(1.03,.92)"},{transform:"translateY(-9%) rotate(5deg)",offset:.34},{transform:"scale(1.057,.895) rotate(-1deg)",offset:.68},{transform:"none"}],{duration:460,easing:"ease-in-out"})),h&&(s=a.animate([{transform:"perspective(6rem) rotateY(77deg) scale(.86)"},{transform:"perspective(6rem) rotateY(-29deg) scale(1.06)",offset:.47},{transform:"perspective(6rem) rotateY(9deg)",offset:.83},{transform:"perspective(6rem) rotateY(0deg)"}],{duration:460,easing:"ease-out"}))}Oe(l),n.addEventListener("bbp:pick",()=>f(13.8,!0)),a.addEventListener("pointerenter",b=>{b.pointerType==="mouse"&&i?.playState!=="running"&&f(18.2)}),a.addEventListener("pointerdown",b=>{let h=a.getBoundingClientRect();f(b.clientX>h.x+h.width*.5?23:-19,!0)})}function sa(){let e=document.querySelector(".studio-peek"),n=e?.querySelector(".peek-print"),r=n?.querySelector(".night-paint");if(!e||!n||!r)return;let a=!1,o=!1,i=async()=>{if(!(!a||o)){if(we()&&!r.firstChild){o=!0;try{r.append(await Xo(!0))}catch{return}finally{o=!1}}n.classList.toggle("moonlit",we())}};new IntersectionObserver(([c])=>{a=!!c?.isIntersecting,a&&e.classList.add("dressed"),e.classList.toggle("nearby",a),a&&i()},{rootMargin:"4% 0px"}).observe(e),window.addEventListener("bbp:hour",()=>{i()})}var bn=["bbp:motion","bbp:view","pagehide","visibilitychange"],$e=new Map;function gn(){$e.forEach(e=>e.forEach(n=>n.cancel()))}function yn(e){if(!$e.size)for(let i of bn)window.addEventListener(i,gn,!0);$e.get(e)?.forEach(i=>i.cancel());let n=[],r=(i,s,c=1040)=>{let l=typeof i=="string"?e.querySelector(i):i;n.push(l.animate(s,{duration:c}))},a=(i,s,c,l=0)=>({offset:i,transform:"scale("+s+")",opacity:c,translate:l+"% 0"}),o=e.dataset.pixel;if(o==="basket"){let i=(l,f,b,h,p,u=p)=>({offset:l,transform:`translate(${f}%,${b}%) rotate(${h}deg) scale(${p},${u})`});r(".pixel-ball",[i(0,0,0,0,1),i(.07,0,7,0,1.1,.86),i(.14,58,-65,52,.89),i(.2,91,-119,83,.77),i(.26,104,-161,120,.68),i(.33,98,-191,155,.61),i(.39,78,-199,181,.56),i(.45,53,-191,208,.53),i(.51,27,-168,230,.49),i(.56,10,-133,248,.48),i(.59,5,-107,260,.47),i(.68,5,-47,304,.6),i(.75,4,6,350,1.06,.88),i(.81,2,-14,355,.96,1.04),i(.86,0,-18,360,1),i(.91,-1,-13,363,1),i(.96,0,3,363,1.05,.94),i(1,0,0,360,1)]),r(".cast-shadow",[a(0,1,1),a(.07,1.07,1),a(.26,.54,.36,89),a(.39,.42,.25,68),a(.59,.51,.47,5),a(.75,1.12,1),a(.86,.86,.79),a(1,1,1)]);let s=[{opacity:0,scale:.32},{opacity:0,scale:.32,offset:.07},{opacity:1,scale:1.07,offset:.22},{scale:1,offset:.29}],c=[{opacity:1,scale:1,offset:.77},{opacity:0,scale:.46,offset:.89},{opacity:0,scale:.46}];r(".pixel-board",[...s,...c]),r(".pixel-net",[...s,{scale:1,offset:.59},{scale:"1.05 1.31",offset:.67},{scale:"1 .92",offset:.73},...c])}else if(o==="peg"){let i=e.querySelector(".little-steel"),s=e.offsetHeight,c=(h,p,u)=>({offset:h,transform:`translate(${p}px,${u}px)`}),l=[c(0,0,0),c(.05,0,s*.055),c(.095,-s*.115,-s*.5),c(.145,-s*.125,-s*1.14),c(.18,s*.018,-s*1.56)],f=0,b=0;e.querySelectorAll(".little-pegs i").forEach((h,p)=>{let u=.275+p*.126,v=h.offsetLeft-i.offsetLeft,E=h.offsetTop-i.offsetTop-i.offsetHeight,y=p===0?c(u-.055,v*.6,E-s*.19):c(u-.045,(f+v)*.5,E-s*.12);l.push(y,c(u,v,E)),f=v,b=E,r(h,[{opacity:0,scale:.2},{opacity:0,scale:.2,offset:.04+p*.022},{opacity:1,scale:1,offset:.18+p*.022},{scale:1,offset:u},{opacity:1,scale:1.56,offset:u+.035},{opacity:0,scale:.2,offset:u+.126},{opacity:0}])}),l.push(c(.82,f*.42,b-s*.19),c(.873,-s*.107,-s*.683),c(.925,-s*.115,-s*.342),c(.97,0,s*.04),c(1,0,0)),r(i,l),r(".pixel-beau",[{transform:"none"},{transform:"rotate(5deg) scale(1,.94)",offset:.08},{transform:"rotate(-4deg) scale(.96,1.04)",offset:.19},{transform:"rotate(3deg)",offset:.47},{transform:"rotate(-3deg)",offset:.86},{transform:"scale(1.06,.91)",offset:.97},{transform:"none"}])}else{let i=o==="slime";r(".cast-shadow",[a(0,1,1),a(.15,1.08,1),a(.46,i?.65:.79,i?.49:.65),a(.78,1.09,1),a(1,1,1)],i?470:410),r(i?"span":"img",[{transform:"none"},{transform:i?"scale(1.18,.68)":"scale(1.06,.9)",offset:.15},{transform:i?"translateY(-44%) scale(.87,1.12)":"translateY(-21%) rotate(9deg)",offset:.33},{transform:i?"translateY(-57%)":"translateY(-26%) rotate(2deg)",offset:.46},{transform:i?"translateY(-39%)":"translateY(-16%) rotate(-7deg)",offset:.6},{transform:i?"scale(1.17,.75)":"scale(1.09,.93)",offset:.78},{transform:"none"}],i?470:410)}$e.set(e,n),Promise.allSettled(n.map(i=>i.finished)).then(()=>{if($e.get(e)===n&&$e.delete(e),!$e.size)for(let i of bn)window.removeEventListener(i,gn,!0)})}function xn(e){let n=e.querySelector(".railrunner"),r=0,a=0;function o(){clearTimeout(r),clearTimeout(a),n.classList.remove("across","station")}return n.addEventListener("animationend",i=>{i.animationName==="trestle-ride"&&o()}),window.addEventListener("bbp:view",o),window.addEventListener("pagehide",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()}),Oe(o),i=>{if(n.classList.contains("across"))return;let s=te();o(),n.classList.add(s?"station":"across");let c=document.createElement("span");c.className="sr-only",c.textContent=s?" A train waits on the bridge with a basketball in a cowboy hat.":" A train carrying a basketball in a cowboy hat crosses the bridge.",i.append(c),s||(r=window.setTimeout(()=>{let l=n.getBoundingClientRect();!document.hidden&&l.bottom>0&&l.top<innerHeight&&be("trestle")},790)),a=window.setTimeout(o,s?5100:7950)}}var{abs:ca,max:at,min:nt,cos:Xe,sin:Ae,atan:la,round:rt,PI:wn}=Math,fa=[2299711,1783144,3178926,6870232,16746827,16774615,16773036],ma=[1053246,3622525,5274298,8381948,16755592,12708607,12254975];function pa(e){return fa.map((n,r)=>{let a=ma[r],o=i=>rt((n>>i&255)*(1-e)+(a>>i&255)*e);return"rgb("+o(16)+","+o(8)+","+o(0)+")"})}var Ke;function da(e,n,r,a,o,i){let s=n[0],c=n[1],l=n[2],f=n[3],b=n[4],h=n[5],p=n[6];e.lineJoin=e.lineCap="round";function u(d,k=0){e.fillStyle=d,e.fill(),k&&(e.lineWidth=k,e.strokeStyle=s,e.stroke())}function v(d){let k=d>0,w=.06+d*o*.79+a*Ae(r),z=.16+d*o+a*(1.19*Ae(r-.32)+.06),T=-.08+d*o+a*(1.24*Ae(r-.71)+.02),R=a*at(0,Xe(r-.38)),P=10-6*d*Xe(w),M=-18*Ae(w)-2,A=P-5*d*Xe(z)-3-5*R,D=M-13*Ae(z),C=A-4*d*Xe(T)-21-3*R,B=D-(13-4*R)*Ae(T)+2*R;e.beginPath(),e.moveTo(6,-2),e.bezierCurveTo(P+4,M*.7,P+3,M,A,D),e.quadraticCurveTo(A-4,B,C,B),e.quadraticCurveTo(A-13,D*.94,A-13,D*.76),e.lineTo(A-16,D*.77),e.quadraticCurveTo(P-16,M*.7,P-14,M*.55),e.lineTo(P-17,M*.57),e.quadraticCurveTo(P-12,M*.15,-9,0),u(k?c:l,2.4),e.beginPath(),e.moveTo(6,-2),e.quadraticCurveTo(P+3,M*.83,A,D),e.quadraticCurveTo(A-1,D*.55,-3,-1),u(k?l:h),e.beginPath(),e.moveTo(P,M),e.bezierCurveTo(A,D,A-4,B,C+5,B),e.strokeStyle=p,e.lineWidth=1.8,e.stroke()}v(-1);let E=8+3*o*Xe(r*.21),y=i?-29:-39;e.beginPath(),e.moveTo(-7,-4),e.quadraticCurveTo(-23,-4,y,-E-1),e.lineTo(-20,0),e.lineTo(y+2,E),e.quadraticCurveTo(-20,5,-7,4),u(c,2),e.beginPath(),e.moveTo(-11,-3),e.quadraticCurveTo(-23,-4,y+4,-E),e.strokeStyle=f,e.lineWidth=1.9,e.stroke(),Ke??=["M-18 0 Q-9-8 4-7 Q15-18 21-6 L28-4 L21-1 C14 16-4 11-18 0Z","M-14 1 Q4 3 12-4 L19-1 C14 11 1 13-14 1Z","M5 1 Q11-2 20-4 Q18 3 12 6Z","M4-7 Q15-17 20-6 Q14-10 4-4Z","M19-6 L27-4 L21-3Z"].map(d=>new Path2D(d)),e.fillStyle=c,e.fill(Ke[0]),e.strokeStyle=s,e.lineWidth=2.3,e.stroke(Ke[0]),e.fillStyle=h,e.fill(Ke[1]),e.fillStyle=b,e.fill(Ke[2]),e.fillStyle=f,e.fill(Ke[3]),e.fillStyle=p,e.fill(Ke[4]),e.beginPath(),e.arc(15,-5.1,2.6,0,2*wn),u(s),e.beginPath(),e.arc(15.4,-5.9,1,0,2*wn),u(h),v(1)}function kn(e){let n=0,r=0,a=0,o=0,i=0,s=0,c=.4,l=1,f=0,b=-1,h=96,p=!1,u=[],v,E=matchMedia("(forced-colors:active)");function y(){let d=[];if(typeof Path2D!="function")return d;for(let k=0;k<2;k++){let w=document.createElement("canvas"),z=w.getContext("2d");if(!z)break;w.hidden=!0,Object.assign(w.style,{position:"absolute",top:"0",left:"0",pointerEvents:"none",width:"96px",height:"96px"}),e.append(w),d.push(z)}return d}return{layout(d,k,w){let z=w.getBoundingClientRect();n=d.width;let T=d.x-k.x,R=d.y-k.y,P=z.y-k.y,M=ca(T*2+n-k.width)<n*.15,A=P<at(.19*k.height,134);if(h=rt(96*nt(window.devicePixelRatio||1,2.5)),M){let D=R+n*.077-(z.bottom-k.top);if(D<23){n=0;return}r=T-.2*n,a=n*.759,o=z.bottom-k.top+.45*D,i=R+.28*n-o,s=R+.153*n-o,c=.626,l=1}else{if(r=z.x-k.x+z.width*(A?.74:.26),a=T+.16*n-r,a<152){n=0;return}o=A?at(P+.08*n,R+.064*n):P-.064*n,i=z.height*.37+P-o,s=R+.281*n-o,c=A?.61:.47,l=n<330?1:1+.226*n/a}f=nt(1.19,at(.43,n*.001029))},paint(d,k){let w=d%43-8;if(w<0||w>3.9*l+.72||!n||E.matches){if(p&&v)for(let T of v)T.canvas.hidden=!0;p=!1;return}p=!0,v??=y(),b!==k&&(u=pa(k),b=k);let z=h/96;for(let[T,R]of v.entries()){let P=T===1,M=(w-T*(.61+.109*Xe(1.43*w)))/3.9,A=R.canvas;if(M<=0||M>=l){A.hidden||(A.hidden=!0);continue}A.hidden&&(A.hidden=!1),A.width!==h&&(A.width=A.height=h);let D=M<c?c:1-c,C=M<c?i:s,B=l===1?1:at(0,nt(1,5.5-5*M)),j=((l===1?M:nt(M,.9)+.1*(1-B*B))-c)/D,I=Ae(7.6*M+T*.4),re=Xe(7*M+T),oe=(d-8)*(P?24.15:19.37)+.42*re,_=at(0,nt(1,.53+1.36*Xe(M*(P?10.9:9.6)-2.23))),Q=.61+.21*Ae(9.9*M+1.6*T)+.079*re,se=r+M*a,V=o+j*j*C+n*(.008*I+T*.019*re)+_*Ae(oe-.5)*f,W=.65*la(2*j*C*B/(a*D))+.06*re+.041*_*Ae(oe),q=f*(P?.751:1)*(.85+.19*Ae(2.7*M))*.75*z;A.style.transform="translate("+(rt(se)-48)+"px,"+(rt(V)-48)+"px)",A.style.opacity=String((P?.72:.835)*nt(1,M*6,(l-M)*14)),R.resetTransform(),R.clearRect(0,0,h,h),R.setTransform(q,0,0,q,(48+se-rt(se))*z,(48+V-rt(V))*z),R.rotate(W),da(R,u,oe,_,Q,P)}}}}function En(e,n,r,a){let o=e.querySelector("picture"),i=o.querySelector("img"),s=Array.from(o.querySelectorAll("source")),c="",l=!1,f=!1,b=0,h=0;function p(){n.removeAttribute("aria-busy"),clearTimeout(h),n.dataset.waiting&&(delete n.dataset.waiting,a(""))}function u(){b++,f=l,p()}function v(y){let d=y.querySelector("img");function k(){if(y===o){if(d.currentSrc.endsWith(".avif")&&y.querySelector("source")){y.querySelectorAll("source").forEach(w=>w.remove());return}e.classList.add("unpainted")}}d.addEventListener("load",()=>{y===o&&e.classList.remove("unpainted")}),d.addEventListener("error",k),d.complete&&!d.naturalWidth&&k()}v(o);async function E(y,d){u(),f=y;let k=b,w=d?y?"night-rear":"night-porch":y?"back":"";if(c===w&&!e.classList.contains("unpainted"))return;n.setAttribute("aria-busy","true"),h=window.setTimeout(()=>{n.dataset.waiting="true",a("Loading the island\u2026")},350);let z=document.createElement("picture");if(w){let R=document.createElement("source");R.type="image/avif",R.srcset=le+"/island/"+w+".avif",z.append(R)}else for(let R of s)z.append(R.cloneNode());let T=new Image(1280,3200);z.append(T),T.className=d?"model-poster lit-print":"model-poster",T.alt=y?"Behind the studio, a squirrel sits beside a computer with a pink heart on the screen. A peg board hangs above the desk.":i.alt,w||(T.sizes=i.sizes,T.srcset=i.srcset),T.src=w?le+"/island/"+w+".webp":i.getAttribute("src");try{try{await T.decode()}catch(R){if(k!==b||!T.currentSrc.endsWith(".avif"))throw R;T=T.cloneNode(),z.replaceChildren(T),await T.decode()}if(k!==b)return;o.replaceWith(z),o=z,c=w,l=y,e.classList.remove("unpainted"),v(z),p(),r(l)}catch{if(k!==b)return;f=l,p(),a("That view couldn\u2019t load. Try again.")}}return{show:(y,d)=>{E(y,d)},stop:u,shown:()=>l,requested:()=>f}}var De={grove:{pin:1,name:"Ringsby",id:6,sound:"sprout",remark:"A very good sprout.",game:"BUBBA CHOP GROVE",url:"bubba-chop-grove",clue:"Say hi to the stump."},basket:{pin:2,name:"Shoot the ball",id:5,sound:"jump",remark:"Nothing but net.",game:"bubba basketball",url:"bubba-basketball",clue:"Look under the hoop."},slime:{pin:4,name:"Wake the slime",id:7,sound:"bloop",remark:"A perfectly innocent slime.",game:"An Incremental Game About Poo",url:"an-incremental-game-about-poo",clue:"Find someone green."},peg:{pin:8,name:"Play the pegs",id:9,sound:"ding",remark:"A fine day for a bounce.",game:"BUBBA PEG SURVIVORS",url:"bubba-peg-survivors",clue:"Try the pegs around back."}},ha={studio:{name:"Step inside",id:0,sound:"knock",remark:"",href:"/about"},mail:{name:"Contact & support",id:11,sound:"bird",remark:"",href:"/support"},arcade:{name:"Our games",id:3,sound:"pick",remark:"",href:"/games"},computer:{name:"Say hello",id:8,sound:"shine",remark:"Thanks for playing! \u2665"},signal:{name:"Tune in",id:10,sound:"owl",remark:"Hoo\u2019s out there?"},water:{name:"Make a splash",id:1,sound:"splash",remark:"Clouds watered today."}},fo={...De,...ha},mo=e=>Object.hasOwn(De,e),St=e=>Object.values(De).filter(n=>e&n.pin).length,qe=(e,n,r)=>Math.max(n,Math.min(e,r));function va(e,n,r){switch(e){case"grove":return n>-115-r*.35&&n<102;case"mail":return n>-158&&n<16;case"slime":return n>-152-r*.43&&n<46;case"basket":return n>-57&&n<155+r*.32;case"water":return n>-88&&n<126-r*.58;case"computer":case"peg":return n<-112+r*.42||n>108-r*.29;case"signal":return n<29+r*.5||n>114-r;case"arcade":return n>-77&&n<64;case"studio":return Math.abs(n)<68-r*.49}}function fr(){let e=document.querySelector("[data-world]"),n=e.querySelector("[data-island]"),r=n.querySelector("[data-stage]"),a=r.querySelector("canvas"),o=n.querySelector(".spin-controls"),i=n.querySelector("[data-rotate-tip]"),s=n.querySelector("[data-spot-label]"),c=n.querySelector("[data-hat-band]"),l=c.querySelector(".invitation"),f=0;function b(){l.hidden=!0,clearTimeout(f)}function h(){te()||!I?.hasPins()||c.hidden||document.hidden||d.open||(l.hidden=!1,f=window.setTimeout(()=>{l.matches(":hover")?l.addEventListener("pointerleave",b,{once:!0}):b()},4750))}let p=[...n.querySelectorAll("[data-spot]")],u=n.querySelector("[data-reaction]"),v=e.querySelector(".sky-sparks"),E=kn(v),y=e.querySelector("[data-pin-count]"),d=e.querySelector(".pins-dialog"),k=document.querySelector(".cinema"),w=e.querySelector("[data-pixels]"),z=e.querySelector("[data-valley]"),T=e.querySelector(".world-progress"),R=e.querySelector(".wordmark"),P=e.querySelector(".pixel-mark"),M=()=>Number(Do("pins"))&15,A=t=>e.classList.contains(t),D=je,C=je,B=He,X=He,j=0,I=null,re=0,oe=0,_=0,Q=!0,se=!1,V=!1,W=null,q=new Float32Array(12).fill(-4),F=-1,Y=!1,S=1,G=0,H=0;function ae(){q.fill(-4),F=-1,Y=!1}let ie=!1,$=0,ce=0,ne=0,J=0,K=null,Z=null,he=0,Ie=0,Se=ot,Re=0,Pt="Turn day into night",bt=window.matchMedia("(max-aspect-ratio: 37/50)"),it=window.matchMedia("(max-aspect-ratio: 17/10)"),gt=window.matchMedia("(min-aspect-ratio: 5/2)"),po=navigator.connection?.saveData;function yt(t){T.textContent=t,clearTimeout(J),t&&(J=window.setTimeout(()=>{T.textContent=""},3200))}let qt=d.querySelector("[data-souvenir]"),st=d.querySelector("[data-save-photo]"),It=d.querySelector("[data-camera]"),xt=d.querySelector(".camera-failure"),Ze,Rt=!1,_e=e.querySelector(".star-field"),uo=e.querySelector("[data-night-sky]"),ho=e.querySelector(".last-light"),ee=!1,Ee=0,_t,Ct,Ut=0;function Ht(){window.clearTimeout(Ut),_t?.cancel(),e.classList.remove("changing-hour")}function Tn(){if(te())return;window.clearTimeout(Ut),e.classList.add("changing-hour");let t=Number(getComputedStyle(ho).opacity);getComputedStyle(_e).opacity,_t?.cancel(),_t=ho.animate([{opacity:t},{opacity:.82,offset:.415},{opacity:0}],{duration:1370,easing:"ease-in-out"}),Ut=window.setTimeout(Ht,1810)}function vo(){if(de!==15||!d.open)return;let t=ee?"starlight":"sunset";qt.src=st.href=le+"/images/postcard-"+t+".jpg",st.download="Big-Bubba-"+t+".jpg"}let Te=zn(),Dt=!1,bo=()=>location.hash==="#hat-pins"||Dt,de=0;function zn(){let t=r.querySelector(".psst"),m=!1,g=0,x=!1,L=()=>{x=!0,clearTimeout(g),t.hidden=!0};return{start:()=>{m||x||de||A("pixels")||!Q||document.hidden||(m=!0,g=window.setTimeout(()=>{de||Z||ke||K||A("pixels")||!Q||document.hidden||d.open||k?.open||(t.hidden=!1,te()||(q[De.grove.id]=_,me()),g=window.setTimeout(()=>{!t.matches(":hover")||matchMedia("(pointer:coarse)").matches?L():t.addEventListener("pointerleave",L,{once:!0})},4600))},bo()?610:3150))},finish:L,showing:()=>!t.hidden}}function go(){de&&I?I.loadPins().then(()=>{Et(),me()}).catch(()=>{}):c.hidden=!0}function Ve(){let t=de=M(),m=St(t);d.open&&!m&&(Dt=!0),y.hidden=!m&&!bo(),m&&Te.finish(),y.classList.toggle("full",t===15),y.querySelector("span").textContent="Pins "+m+"/4",y.title=m===4?"Open the island camera and postcards":"View your hat pins",c.setAttribute("aria-label",y.title),y.setAttribute("aria-label",`Pins ${m}/4 \xB7 ${y.title}`);let g=d.querySelector("ul"),x=d.querySelector(".pin-band");g.replaceChildren(),x.replaceChildren();for(let[L,U]of Object.entries(De)){let N=!!(t&U.pin),O=document.createElement("span");O.className="pin pin-"+L+(N?" earned":""),O.setAttribute("aria-hidden","true"),p.find(Ge=>Ge.dataset.spot===L).classList.toggle("beckon",!N),z.querySelector('[data-pixel="'+L+'"]')?.classList.toggle("beckon",!N);let pe=document.createElement("li"),ve=document.createElement("span");ve.className="clue",ve.setAttribute("aria-hidden","true"),ve.textContent="?";let xe=document.createElement(N?"a":"span"),Ce=A("pixels")&&L==="basket"?"Shoot the orange ball.":A("pixels")&&L==="peg"?"Look for the top hat.":U.clue;xe.textContent=N?U.game:Ce,xe instanceof HTMLAnchorElement&&(xe.href=to("/games/"+U.url)),pe.append(N?O.cloneNode(!0):ve,xe),g.append(pe),x.append(O)}d.classList.toggle("complete",t===15),d.querySelector("h2").textContent=m===4?"The whole gang!":"Hat pins",d.querySelector("[data-pin-message]").textContent=m===4?A("pixels")?"Open the island camera for a campfire photo.":ee?"Visit in daylight for a second postcard.":"Come back after dark for a second postcard.":"Find all four pins "+(A("pixels")?"in the valley":"on the island")+" for a group photo.",st.parentElement.hidden=qt.parentElement.hidden=st.hidden=m!==4,m!==4&&(ct(),Ze?.()),t||Qe(),m===4?vo():(qt.removeAttribute("src"),st.removeAttribute("href")),go()}let ue;function ct(){if(ue?.shutter)for(let t=1;t<q.length;t++)q[t]>_&&(q[t]=-4);ue?.stop.abort(),ue=void 0}function Ln(){if(!I?.hasPins())return;let t=new AbortController,m=(C-je)%Me,g=Math.abs(m)>Math.PI-.08?Math.sign(m)*Me-m:-m,x=Math.abs(g)<.38?0:g;ue={from:C,rise:X,turn:x,begin:Math.max(...lt)+.13,duration:x?.46+Math.abs(x)*.175:0,stop:t};for(let L of["pointerdown","keydown","wheel","scroll","pagehide","bbp:motion","bbp:hour"])window.addEventListener(L,ct,{capture:!0,passive:!0,signal:t.signal});document.addEventListener("visibilitychange",ct,{signal:t.signal})}function Mn(){if(!ue)return-1;let{from:t,rise:m,turn:g,begin:x,duration:L}=ue,U=_-x;if(U<0)return-1;if(U>=L&&(ue.shutter===void 0&&(ue.shutter=_+.617,Oo(ue.shutter,q)),q[10]=Wo(ue.shutter,_)),ue.shutter!==void 0&&_-ue.shutter>.81)return ct(),K&&(u.textContent="",K=null),h(),-1;if(g){let N=Math.min(1,U/L),O=N*N*(3-2*N);he=Ie=j=0,D=C=t+g*O,B=X=m+(He-m)*O+.064*Math.sin(O*Math.PI)}return(U-L)*1.51-.108}let lt=new Float32Array(4),ye=0;function An(){if(!ye)return;let t=!1;for(let m=0;m<4;m++){let g=1<<m;!(g&ye)||_<lt[m]||(ye&=~g,t=!0)}t&&(!ue&&!ye&&K&&u.classList.contains("waiting")&&(u.classList.remove("waiting"),u.animate([{opacity:0},{opacity:1}],{duration:135}),wo(1780)),Et(),y.animate([{scale:1},{scale:1.085,offset:.4},{scale:1}],{duration:300}),be(de===15&&!ye?"shine":"star",St(de&~ye)))}function Qe(){ct(),b(),u.classList.remove("waiting"),lt.fill(0),ye&&(ye=0,Et())}function Sn(t){let m=de===15,g=y;if(te())return;let x=t.dataset.spot;if(I&&mo(x)){let pt=De[x].pin,Lt=_+.83+(x==="basket"?1.13:x==="peg"?1.14:.36);lt[Math.log2(pt)]=Lt,ye|=pt;return}let L=t.getBoundingClientRect(),U=g.getBoundingClientRect(),N=document.createElement("span");N.className="award pin earned pin-"+(t.dataset.spot||t.dataset.pixel),N.setAttribute("aria-hidden","true");let O=L.left+L.width*.5,fe=L.top+L.height*.5,pe=U.left+U.width*.5-O,ve=U.top+U.height*.5-fe;N.style.left=O+"px",N.style.top=fe+"px",document.body.append(N);let xe=Math.max(-fe+50,Math.min(-72,ve*.58-130)),Ce=N.animate([{transform:"scale(.32) rotate(-60deg)",opacity:0},{transform:"translate(0,-48px) scale(1.08) rotate(18deg)",opacity:1,offset:.23},{transform:`translate(${pe*.46}px,${xe}px) rotate(-12deg)`,offset:.56},{transform:`translate(${pe}px,${ve}px) scale(.38)`,opacity:1}],{duration:m?1150:870,easing:"cubic-bezier(.18,.54,.44,.96)",delay:t.dataset.pixel==="peg"||t.dataset.pixel==="basket"?700:0,fill:"backwards"}),Ge=()=>N.remove();Ce.oncancel=Ge,Ce.onfinish=()=>{Ge(),!te()&&!d.open&&(g.animate([{scale:1},{scale:1.085,offset:.4},{scale:1}],{duration:300}),m&&be("shine"))};let Ye=()=>Ce.cancel();window.addEventListener("bbp:motion",Ye,{once:!0}),window.addEventListener("bbp:view",Ye,{once:!0}),Ce.finished.catch(()=>{}).then(()=>{window.removeEventListener("bbp:motion",Ye),window.removeEventListener("bbp:view",Ye)})}Ve(),window.addEventListener("pageshow",()=>{Ve(),me()}),window.addEventListener("storage",()=>{M()!==de&&Ve(),me()}),window.addEventListener("hashchange",Ve),i.textContent="Turn around",o.hidden=!1;let Nt=Fo(d,"pins",()=>{M()||(Dt=!0,Ve()),Bt()});function Bt(t=y){Te.finish(),Qe(),Nt.show(0,t),vo()}y.onclick=()=>{Bt(),be("open")},It.addEventListener("click",()=>{yo()});async function yo(t=!1){if(!(Rt||de!==15||Ze)){Rt=!0,xt.hidden=!0,It.setAttribute("aria-busy","true");try{let{develop:m}=await import("./camera-TNEMVPC3.js");if(!d.open||de!==15)return;let g=!A("pixels")&&I?{canvas:a,model:I,elevation:He,frameSize:ot}:null;Ze=m(d,ee,D,g,A("pixels"),()=>{Ze=void 0,g&&I===g.model&&(Ne(),d.open&&zo(te()))},t)}catch{xt.textContent="The camera couldn\u2019t open. You can still save the postcard.",xt.hidden=!1}finally{Rt=!1,It.removeAttribute("aria-busy")}}}d.querySelector("[data-pin-close]").onclick=()=>Nt.close(),d.addEventListener("click",t=>{if(t.target===d){let m=d.getBoundingClientRect();(t.clientX<m.left||t.clientX>m.right||t.clientY<m.top||t.clientY>m.bottom)&&Nt.close()}}),d.addEventListener("close",()=>{Ze?.(),xt.hidden=!0,be("close"),me(),Le()}),k?.addEventListener("close",()=>{me(),Le()});function xo(t,m){let g=fo[t],x=m.getBoundingClientRect(),L=(x.left*2+x.width)/window.innerWidth-1;be(g.sound,t==="water"&&!I?1:0,qe(L,-1,1));let U=g.remark;if(mo(t)){let N=M();N&De[t].pin||(No("pins",String(N|De[t].pin)),Ve(),Sn(m),U=de===15?"All four! Check your pins.":"Hat pin "+St(M())+" of 4!",ye||be("star",St(M())))}return U}for(let t=0;t<26;t++){let m=document.createElement("i");m.style.setProperty("--s",4+Math.random()*13+"px"),m.style.setProperty("--x",Math.random()*100+"%"),m.style.setProperty("--y",3+Math.random()*77+"%"),m.style.setProperty("--d",-4*Math.random()+"s"),m.style.setProperty("--t",1.55+Math.random()*3.2+"s"),v.append(m)}function Pn(t,m){if(!te())for(let g=0;g<9;g++){let x=document.createElement("i");x.append(y.querySelector("svg").cloneNode(!0)),x.style.setProperty("--x",t*100+"%"),x.style.setProperty("--y",m*100+"%");let L=g*Me/9,U=45+27*Math.random(),N=Math.sin(L)*U,O=Math.cos(L)*U;r.querySelector(".island-sparks").append(x);let fe=x.animate([{transform:"translate(0,0) scale(.36)"},{transform:`translate(${N*.68}px,${O*.7-18}px) rotate(92deg) scale(.86)`,offset:.48},{transform:`translate(${N}px,${O+4}px) rotate(190deg) scale(.15)`,opacity:0}],{duration:500+Math.random()*370,easing:"ease-out"});fe.onfinish=()=>x.remove()}}let wt=0,ft=0;function Ft(t,m,g){let x=qe(m,g,1-g);t.style.left=x*100+"%",t.style.setProperty("--tail",50+qe((m-x)/Math.max(.01,2*g),-.36,.36)*100+"%")}function kt(t){return Math.min(.5,(t.offsetWidth*.5+7)/Math.max(1,r.clientWidth))}function Et(){let t=de&&I?.hasPins()&&hn(de&~ye,D,B,Se);if(c.hidden=!t,!t){l.hidden||b(),Z===c&&(s.hidden=!0,Z=null);return}c.style.left=t.x*100+"%",c.style.top=t.y*100+"%",c.style.width=t.width*100+"%",c.style.height=t.height*100+"%",Z===c&&(Ft(s,t.x,wt),s.style.top=Math.max(.13,t.y-t.height*.5-.033)*100+"%")}function Je(){Et();let t=(D+Math.PI)%Me,m=((t<0?t+Me:t)-Math.PI)*360/Me,g=(B-He)*360/Me;for(let x of p){let L=x.dataset.spot,U=vt(lo[L],D,B,Se),N=va(L,m,g);if(!N&&x===Z&&(s.hidden=!0,Z=null),!N&&x===K&&(u.textContent="",K=null),x.hidden=!N,!!N){if(x.style.left=U.x*100+"%",x.style.top=U.y*100+"%",Z===x){if(L==="studio"){let O=vt([.295,-1.142,1.328],D,B,Se);x.parentElement.style.setProperty("--latch-x",O.x*100+"%"),x.parentElement.style.setProperty("--latch-y",O.y*100+"%")}Ft(s,U.x,wt),s.style.top=Math.max(.13,U.y-(L==="water"?.161:L==="mail"?.142:L==="computer"?.154:.072))*100+"%"}if(K===x){let O=L==="signal",fe=O?U.x<.5?Math.min(U.x,.45-ft):Math.max(U.x,.55+ft):U.x;Ft(u,fe,ft);let pe=L==="water"?I&&te()?.438:.237:L==="basket"?.305:L==="computer"?.17:L==="grove"||L==="slime"?.176:.105;u.style.top=qe(U.y-pe,O?.091:.15,.79)*100+"%"}}}}function wo(t){clearTimeout(ne),ne=window.setTimeout(()=>{u.textContent="",K=null,te()&&(F=-1,me())},t)}function qn(t,m){b();let g=t.dataset.spot,x=fo[g];if(Te.finish(),g==="basket"&&_-q[x.id]<oo)return;let L=mo(g)&&!(M()&De[g].pin)&&!!I&&!te(),U=xo(g,t);if(L&&de===15&&m.detail>0&&Ln(),"href"in x){location.assign(to(x.href));return}te()?F=x.id:I&&(q[x.id]=_,g==="basket"&&(Y=!0)),s.hidden=!0,Z=null,u.classList.toggle("tuned",g==="signal"),u.textContent=g==="signal"&&r.clientWidth<331?"Hoo?":U,u.getAnimations().forEach(fe=>fe.cancel());let N=g==="water"&&I&&!te();u.classList.toggle("waiting",L),N&&u.animate([{opacity:0},{opacity:0,offset:.87},{opacity:1}],{duration:1315}),ft=kt(u),K=t,Je();let O=vt(lo[g],D,B,Se);!L&&(g!=="water"||!I)&&Pn(O.x,O.y),wo(L?5500:N?3020:2350),me()}function Ne(){if(A("pixels")||Ze)return;Z&&(wt=kt(s)),K&&(ft=kt(u));let t=Math.min(window.devicePixelRatio||1,1.85),m=te()?t:ie?t*S:Math.max(Math.min(t,1),t*S),g=qe(Math.round(r.clientWidth*m),288,1312);if(!r.clientWidth)return;let x=r.getBoundingClientRect(),L=e.getBoundingClientRect();E.layout(x,L,R);let U=Math.max(0,x.top-L.top,L.bottom+Math.min(240,Math.max(88,.147*L.width))-x.bottom),N=Math.min(Math.ceil((U+1)*g/x.width),Math.floor((4096-g)/2)),O=g+2*N;a.width!==g&&(a.width=g),a.height!==O&&(a.height=O),a.style.height=O/g*100+"%",a.style.top=-N/g*100+"%",Je(),me()}let ke=!1,Be=-1,ko=0,Eo=0,To=0,Gt=0,Ot=0,Tt=0;function Wt(t){if(oe=0,!Q||document.hidden||A("pixels")||!I||d.open||k?.open)return;let m=te(),g=m?0:he,x=m?0:Ie,L=ke||Math.abs(j)>.03||Math.abs(D-C-g)>.005||Math.abs(B-X-x)>.006,N=!Te.showing()&&(_-q[10]<2.72||_-Math.max(q[1],q[5],q[6],q[7],q[8],q[9])<1.69)||Ee!==(ee?1:0),O=re?t-re:0,fe=!!ue&&_>=ue.begin-.05,pe=L||N||fe||!!ye||_-q[11]<.57,ve=S<.64?68:S<.78?56:S<.95?45:32;if(!m&&re&&O<(pe?10.7:ve)){oe=requestAnimationFrame(Wt);return}let xe=re?Math.min(O*.001,pe?.052:.096):.016,Ce=S;re=t,m||(_+=xe,!ke&&Math.abs(j)>.008&&(C+=j*xe,j*=Math.exp(-xe*5.8)),pe&&($=t+220),O>(pe?40:ve+21)?(G++,H=0):(O>0&&O<(pe?20:ve+7)&&H++,G=Math.max(0,G-.14)),G>14&&S>.61&&(S=Math.max(.6,S*.81),G=H=0),H>320&&G<4&&S<1&&(S=Math.min(1,S+.1),H=0));let Ge=!m&&t<$;(Ce!==S||ie!==Ge)&&(ie=Ge,(Ce!==S||S<1)&&Ne());let Ye=m?1:ke?.66:1-Math.exp(-xe*10.5),pt=C+g,Lt=X+x;D+=(pt-D)*Ye,B+=(Lt-B)*Ye,An();let Nn=Mn();Se=ot+Math.max(0,B-He)*2.8;let Uo=ee?1:0;if(Ee=m?Uo:qe(Uo,Ee-xe*.742,Ee+xe*.742),E.paint(m?0:_,Ee),ee&&Ct?.(m?0:_),zo(m,Nn),n.classList.add("alive"),(Math.abs(pt-D)>1e-5||Math.abs(Lt-B)>1e-5||L||m||fe)&&Je(),!m&&!oe){let Ho=ve-11-Math.max(0,performance.now()-t);pe||Ge||Ho<8?oe=requestAnimationFrame(Wt):ce=window.setTimeout(me,Ho)}}function zo(t,m=-1){let g=jo[F]??-1;I?.draw(D,B,Se,t?0:_,g<0?-1:F,g,de,Ee*Ee*(3-2*Ee),m,ye&&!t?lt:void 0,t?void 0:q),Y&&!t&&_-q[5]>=.9&&(Y=!1,be("catch"))}function me(){ce&&(clearTimeout(ce),ce=0),!oe&&I&&Q&&!document.hidden&&!A("pixels")&&(oe=requestAnimationFrame(Wt))}function et(){ae(),Qe();let t=I?Math.cos(D)<-.5:ze.requested();W?.abort(),W=null,I?.dispose(),I=null,se=!0,E.paint(0,0),n.classList.remove("alive"),B=X=He,Se=ot,Xt(ze.shown()),ze.show(t,ee),o.hidden=!1,i.textContent="Turn around",Je()}async function jt(){if(I||W||se||A("pixels"))return;if(po){et();return}let t=W=new AbortController;try{let m=ee||we(),g=await mn(a,le+"/island/",t.signal,m);if(m&&!ee&&await _o,W!==t){g?.dispose();return}if(g&&ee!==m){let x=await(ee?g.loadNight():g.loadDay()).catch(()=>!1);if(W!==t){g.dispose();return}if(!x){g.dispose(),et();return}}if(g&&ze.requested()!==ze.shown()&&Xt(ze.requested()),I=g,!I){et();return}ze.stop(),Ee=ee?1:0,go(),i.textContent="Drag to spin",o.hidden=!1,Ne()}catch{W===t&&et()}finally{W===t&&(W=null)}}function Lo(){b(),Te.finish(),j=he=Ie=0,Z=null,s.hidden=!0,u.textContent="",K=null}let ze=En(r,o,Xt,yt);function Xt(t){I||(D=C=t?je+Math.PI:je,Je())}function Vt(t){if(Lo(),be("tick"),!I){ze.show(!ze.requested(),ee);return}let m=Math.round((C-je)/(Math.PI/2))+t;C=je+m*Math.PI/2+((m%4+4)%4===3?Me/18:0),X=He,me()}o.addEventListener("click",t=>{if(V&&t.detail!==0)return;let m=t.target.closest("[data-spin]")?.dataset.spin;Vt(Number(m||1))}),o.addEventListener("keydown",t=>{t.altKey||t.ctrlKey||t.metaKey||t.shiftKey||t.key!=="ArrowLeft"&&t.key!=="ArrowRight"||(t.preventDefault(),Vt(t.key==="ArrowRight"?1:-1))});let Pe=r;function In(t){!t.isPrimary||t.button!==0||Be!==-1&&Be!==t.pointerId||(Pe=t.currentTarget===o?o:r,!(!I&&Pe===r)&&(Be=t.pointerId,ko=Ot=t.clientX,Eo=t.clientY,To=D,Gt=B,Tt=t.timeStamp,j=0,V=!1,Pe===o&&t.target.closest("button")?.setPointerCapture(Be)))}function Rn(t){if(!t.isPrimary||t.currentTarget!==Pe&&Be!==-1)return;if(Be!==t.pointerId){if(I&&t.pointerType==="mouse"&&!te()&&t.target===r){let N=r.getBoundingClientRect();he=((t.clientX-N.left)/N.width-.5)*.15,Ie=((t.clientY-N.top)/N.height-.5)*-.066,me()}return}let m=t.clientX-ko,g=t.clientY-Eo,x=Pe===o;if(!ke&&Math.abs(m)+(!x&&t.pointerType==="mouse"?Math.abs(g):0)<6||(ke||(Lo(),Pe.setPointerCapture(t.pointerId),n.classList.add("turning"),V=ke=!0),!I))return;let L=Math.max(1,Pe.clientWidth),U=Me*(x?.652:.88)/L;j=qe(.45*j-.55*(t.clientX-Ot)*U*1e3/Math.max(6,t.timeStamp-Tt),-4,4),Ot=t.clientX,Tt=t.timeStamp,C=To-m*U,X=x?Gt:qe(Gt+g/L*.66,.09,.6),me()}function zt(t){t.pointerId===Be&&(ke&&(t.timeStamp-Tt>100||te())&&(j=0),ke&&!I&&t.type==="pointerup"&&Vt(1),ke=!1,Be=-1,n.classList.remove("turning"),Pe.hasPointerCapture(t.pointerId)&&Pe.releasePointerCapture(t.pointerId),V&&window.setTimeout(()=>{V=!1},60),me())}for(let t of[r,o])t.addEventListener("pointerdown",In),t.addEventListener("pointermove",Rn),t.addEventListener("pointerup",zt),t.addEventListener("pointercancel",zt),t.addEventListener("lostpointercapture",m=>{m.target===t&&zt(m)});r.addEventListener("pointerleave",t=>{he=Ie=0,Pe===r&&!ke&&!r.hasPointerCapture(t.pointerId)&&zt(t)});for(let t of[c,...p]){let m=()=>{if(!(ke||K===t||ue&&_>=ue.begin)){if(!l.hidden){if(t===c)return;b()}Te.showing()&&t.dataset.spot==="grove"&&!t.matches(":focus-visible")||(Te.showing()&&Te.finish(),t.dataset.spot==="mail"&&_-q[11]>.87&&!te()&&(q[11]=_,me()),Z=t,s.hidden=!1,s.textContent=t===c?de===15?"Island camera":"Hat pins":fo[t.dataset.spot].name,wt=kt(s),Je())}},g=()=>{s.hidden=!0,Z=null};t.addEventListener("pointerenter",x=>{x.pointerType==="mouse"&&m()}),t.addEventListener("pointerleave",g),t.addEventListener("focus",()=>{t.matches(":focus-visible")&&m()}),t.addEventListener("blur",g),t.addEventListener("click",x=>{if(!(V&&x.detail!==0))if(t===c){let L=!l.hidden&&l.contains(x.target);g(),Bt(c),L?yo(!0):be("open")}else qn(t,x)})}a.addEventListener("webglcontextlost",t=>{t.preventDefault(),et()}),a.addEventListener("webglcontextrestored",()=>{se=!1,jt()});let Mo=typeof IntersectionObserver=="function"?new IntersectionObserver(([t])=>{Q=!!t?.isIntersecting,e.classList.toggle("asleep",!Q),Q?(jt(),re=0,me(),Le(),Te.start()):Qe()}):null;if(typeof ResizeObserver=="function"){let t=new ResizeObserver(Ne);t.observe(r),t.observe(e)}else window.addEventListener("resize",Ne);document.addEventListener("visibilitychange",()=>{document.hidden||(re=0,me(),Le())}),Oe(()=>{he=Ie=j=0,re=$=0,ie=!1,ae(),te()&&(Qe(),Ht(),u.getAnimations().forEach(t=>t.cancel()),z.querySelector(".pixel-reply")?.getAnimations().forEach(t=>t.cancel()),e.querySelector(".island-sparks").replaceChildren()),Ne(),Le()});let Yt=z.querySelector("picture"),Ao=e.querySelectorAll("[data-night]"),Fe=z.querySelector("canvas"),ge=Fe.getContext("2d");typeof ResizeObserver=="function"?new ResizeObserver(()=>{Kt=0,Le()}).observe(Fe):window.addEventListener("resize",Le);let _n=Array.from({length:46},()=>[Math.random(),Math.random(),Math.random()*Me]),$t=0,Kt=0;function Le(){!$t&&A("pixels")&&ge&&($t=requestAnimationFrame(Cn))}function Cn(t){if($t=0,!Q||document.hidden||d.open||k?.open||!A("pixels")||!ge)return;let m=Math.max(220,Math.round(Fe.clientWidth*.5)),g=Math.round(Fe.clientHeight*.5);if(!te()&&t-Kt<42){Le();return}(Fe.width!==m||Fe.height!==g)&&(Fe.width=m,Fe.height=g),ge.clearRect(0,0,m,g);let x=(t-Re)*.001;_n.forEach(([L,U,N],O)=>{let fe=x+N,pe=Math.round(m*L+11*Math.sin(fe*.69)),ve=Math.round((O%3===0?.22*U:.95-U*.27)*g+4*Math.cos(fe*.88));ge.fillStyle=O%3===0?"#fff5e4":"#ffec65",ge.globalAlpha=.52+.4*Math.cos(fe*2),ge.fillRect(pe,ve,2,2),ge.globalAlpha>.8&&(ge.globalAlpha=.4,ge.fillRect(pe-2,ve,6,1),ge.fillRect(pe,ve-2,1,6))});for(let L=0;L<12;L++){let U=x*2.5+L*.86,N=m*(.5+.036*Math.sin(L*2.8)),O=g*((bt.matches?.575:it.matches?.636:gt.matches?.604:.58)+L*.007);ge.fillStyle=ee?"#d0f3ff":"#fff6a8",ge.globalAlpha=.36+.3*Math.sin(U),ge.fillRect(Math.round(N),Math.round(O),6+4*Math.sin(U),1)}ge.globalAlpha=1,Kt=t,te()||Le()}let mt=!1;function So(t){let m=t.querySelector("span"),g=m.textContent;t.setAttribute("aria-busy","true");let x=window.setTimeout(()=>{m.textContent="Loading\u2026"},260);return()=>{clearTimeout(x),m.textContent==="Loading\u2026"&&(m.textContent=g),t.removeAttribute("aria-busy"),mt=!1}}async function Po(t){let m=t?"midnight":"ranch",g=le+"/images/"+m,x=g+(bt.matches?"-mobile":it.matches?"-tablet":gt.matches?"-cinema":""),L=async O=>{let fe=new Image;return fe.src=x+O,await fe.decode(),O},U=await L(".webp").catch(()=>L(".png")),N=Yt.querySelectorAll("source");N[0].srcset=g+"-mobile"+U,N[1].srcset=g+"-tablet"+U,N[2].srcset=g+"-cinema"+U,Yt.querySelector("img").src=g+U}function Zt(t){yt(""),ee=t,e.classList.remove("sunlit"),e.classList.toggle("midnight",ee),Ve(),Ao.forEach(m=>{let g=ee?A("pixels")?"Bring back the sunset":"Bring back daylight":Pt;m.title=g;let x=m.querySelector("span");x&&(x.textContent=ee?A("pixels")?"Sunset":"Daylight":"Nightfall"),m.setAttribute("aria-label",x?.textContent?x.textContent+" \xB7 "+g:g)})}async function qo(t,m=!1){if(t){_e.hasAttribute("src")||(uo.srcset=le+"/images/starlight-tall.webp",_e.sizes="100vw",_e.srcset=le+"/images/starlight-small.webp 960w, "+le+"/images/starlight.webp 1774w",_e.src=le+"/images/starlight.webp");let g=I,x=_e.decode().catch(U=>{throw uo.removeAttribute("srcset"),_e.removeAttribute("srcset"),_e.removeAttribute("src"),U}),[L]=await Promise.all([g?.loadNight(),x]);if(L===!1||I&&I!==g&&!await I.loadNight())throw Error("Lamplight unavailable");_e.hidden=!1,Ct??=Vo(e.querySelector(".aurora")),Ct?.(te()?0:_)}else if(I&&!await I.loadDay())throw Error("Daylight unavailable");m?Tn():Ht(),Zt(t),I||ze.show(ze.requested(),ee),me()}async function Io(t,m=!1){if(Qe(),mt)return;mt=!0,Te.finish();let g=So(w);try{t?(P.src=P.dataset.src,await Promise.all([Po(ee),P.decode()]),Re=performance.now()):await qo(ee);let x=m?void 0:Qo(e,w,t);if(e.classList.toggle("pixels",t),e.parentElement.classList.toggle("retro",t),window.dispatchEvent(new Event("bbp:view")),Zt(ee),n.hidden=t,z.hidden=!t,R.hidden=t,P.hidden=!t,w.querySelector("span").textContent=t?"3D mode":"Pixel mode",!m){be(ee?"night":"day"),be("shine");try{history.replaceState({...history.state,bbpView:t?"pixels":"island"},"")}catch{}try{let L=eo();t&&L?sessionStorage.setItem(Mt,L):sessionStorage.removeItem(Mt)}catch{}}if(t)ae(),Le();else{clearTimeout(Jt);let L=z.querySelector(".pixel-reply");L.getAnimations().forEach(U=>U.cancel()),L.textContent="",Ne(),jt()}x?.()}catch{m||yt("The scene couldn\u2019t load. Try again in a moment.")}finally{g()}}w.addEventListener("click",()=>{Io(!A("pixels"))});async function Qt(t,m=!1){if(mt||t===ee)return;mt=!0;let g=So(e.querySelector(".sky-toggle"));try{A("pixels")?(await Po(t),Zt(t),Le()):await qo(t,m),m?(Bo(ee),be(ee?"night":"day"),A("pixels")&&!te()&&Yt.animate([{opacity:.4},{opacity:1}],{duration:500})):Ee=ee?1:0}catch{ee||e.classList.add("sunlit"),m&&yt("The sky couldn\u2019t change. Try again.")}finally{g()}}Ao.forEach(t=>t.onclick=()=>{Qt(!ee,!0)}),window.addEventListener("bbp:hour",()=>{Qt(we())});function Un(){if(history.state?.bbpView)return history.state.bbpView==="pixels";try{let t=eo();return!!t&&sessionStorage.getItem(Mt)===t}catch{return!1}}let Ro=Un();async function Hn(){if(Ro){if(ee=we(),await Io(!0,!0),A("pixels")){Ee=ee?1:0;return}ee=!1}await Qt(we())}let _o=Hn(),Dn=xn(z),Jt=0;z.querySelectorAll("[data-pixel]").forEach(t=>t.onclick=()=>{let m=t.dataset.pixel,g=xo(m,t),x=z.querySelector(".pixel-reply");x.getAnimations().forEach(O=>O.cancel()),x.textContent=g,m==="basket"&&Dn(x);let L=x.offsetWidth*.5+11,U=t.offsetLeft+t.offsetWidth*.5,N=qe(U,L,e.clientWidth-L);if(x.style.left=N+"px",x.style.setProperty("--tail",qe(L-13+U-N,18,x.offsetWidth-22)+"px"),x.style.bottom=e.clientHeight-t.offsetTop+12+"px",!te())if(yn(t),m==="basket"||m==="peg")x.animate([{opacity:0},{opacity:0,offset:.9},{opacity:1}],{duration:1040});else{let O="translateY(-"+Math.ceil(t.offsetHeight*(m==="slime"?.59:.36))+"px)";x.animate([{transform:O},{transform:O,offset:.54},{transform:"none"}],{duration:550})}clearTimeout(Jt),Jt=window.setTimeout(()=>{x.textContent=""},2500)});function Co(){Mo?Mo.observe(e):(et(),Te.start())}Ro?_o.then(Co):Co(),Ne(),vn(po)}export{fr as initWorld};
