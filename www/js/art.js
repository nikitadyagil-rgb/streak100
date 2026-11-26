let bid=0;
/* streak badges: 20 tiers, from a plain ember to an ornate winged crown. Each tier adds detail. */
const A={
  flame:'M32 6c4 10 14 14 14 28a14 14 0 0 1-28 0c0-7 4-10 7-14 1 5 3 7 5 7-2-8 0-14 2-21z',
  flameIn:'M32 28c2 5 7 7 7 14a7 7 0 0 1-14 0c0-4 2-5 3.5-7 .5 2.5 1.5 3.5 2.5 3.5-1-4 0-7 1-10.5z',
  bolt:'M36 4 14 36h14l-4 24 26-34H36z',
  star:'m32 5 8 17 19 2-14 13 4 19-17-10-17 10 4-19L5 24l19-2z',
  crown:'M8 46 4 18l16 12 12-22 12 22 16-12-4 28z',
  shield:'M32 5 52 12v16c0 14-9 24-20 30C21 52 12 42 12 28V12z',
  gem:'M20 14h24l12 14-24 28L8 28z',
  wing:'M14 36C6 36 1 29 1 19c7 2 12 6 15 11-1-6 0-11 4-15 3 7 3 14 1 21z'
};
function tierArt(t,M,L,D){
  const bk=[],base=[],fr=[];let k=1;
  const P=(d,f=M,x='')=>`<path d="${d}" fill="${f}" stroke="rgba(255,255,255,.7)" stroke-width="1.4" stroke-linejoin="round" ${x}/>`+(f===M&&typeof t==='number'?`<path d="${d}" fill="${M.slice(0,-1)}g)" ${x}/>`:'');
  const sm=(d,s,f,o=1)=>`<path d="${d}" transform="translate(32 33) scale(${s}) translate(-32 -33)" fill="${f}" fill-opacity="${o}" stroke="${L}" stroke-width="${o<1?1.6:0}" stroke-opacity=".8"/>`;
  const ring=(r,w=2)=>`<circle cx="32" cy="34" r="${r}" fill="${D}" fill-opacity=".28" stroke="${L}" stroke-width="${w}" stroke-opacity=".8"/>`;
  const band=`<rect x="8" y="45" width="48" height="9" rx="3.5" fill="${D}" stroke="rgba(255,255,255,.6)" stroke-width="1.2"/>`;
  const gems=[18,32,46].map(x=>`<circle cx="${x}" cy="49.5" r="2.4" fill="#fff" fill-opacity=".92"/>`).join('');
  const tips=[[4,18],[32,8],[60,18]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="${L}" stroke="rgba(255,255,255,.7)" stroke-width="1"/>`).join('');
  const spark=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="tw" d="M0-4 1-1 4 0 1 1 0 4-1 1-4 0-1-1z" fill="#fff"/></g>`;
  const wings=()=>`<g fill="${D}" stroke="rgba(255,255,255,.65)" stroke-width="1.2" stroke-linejoin="round"><g class="flapL"><path d="${A.wing}"/></g><g transform="translate(64 0) scale(-1 1)"><g class="flapL"><path d="${A.wing}"/></g></g></g>`;
  const laurel=()=>{let o='';for(let i=0;i<7;i++){const th=(120+i*20)*Math.PI/180,x=32+27*Math.cos(th),y=34-27*Math.sin(th),tan=Math.atan2(-Math.cos(th),-Math.sin(th))*180/Math.PI;
      o+=`<ellipse transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(tan+26).toFixed(0)})" rx="5.6" ry="2.4" fill="${L}"/>`;}
    return `<g stroke="rgba(255,255,255,.5)" stroke-width=".6">${o}<g transform="translate(64 0) scale(-1 1)">${o}</g></g>`;};
  const rays=()=>{let o='';for(let i=0;i<20;i++){const a=i*Math.PI/10,r1=26,r2=i%2?30:32.5;
      o+=`<line x1="${(32+r1*Math.cos(a)).toFixed(1)}" y1="${(34+r1*Math.sin(a)).toFixed(1)}" x2="${(32+r2*Math.cos(a)).toFixed(1)}" y2="${(34+r2*Math.sin(a)).toFixed(1)}"/>`;}
    return `<g class="rot" stroke="${L}" stroke-width="2" stroke-linecap="round" opacity=".85">${o}</g>`;};
  const facets=`<path d="M20 14h24l-12 14z" fill="#fff" fill-opacity=".4"/><path d="M8 28 20 14l12 14z" fill="#fff" fill-opacity=".2"/><path d="M56 28 44 14 32 28z" fill="#000" fill-opacity=".12"/><path d="M8 28h48L32 56z" fill="#000" fill-opacity=".16"/><path d="M8 28h48M20 14l12 14 12-14M32 28v28" fill="none" stroke="${L}" stroke-width="1.3" stroke-opacity=".8"/>`;
  const fire=()=>`<g class="flick">${P(A.flame)}${P(A.flameIn,L)}</g>`;
  if(typeof t==='number')bk.push(`<circle class="${t>=8?'pulse':''}" cx="32" cy="34" r="31" fill="${M.slice(0,-1)}r)" opacity="${(0.25+t*0.04).toFixed(2)}"/>`);
  const tf=(dx,s)=>`transform="translate(${32+dx} 34) scale(${s}) translate(-32 -34)"`;
  switch(t){
    case 0:base.push(`<circle cx="32" cy="36" r="11" fill="${M}" stroke="rgba(255,255,255,.7)" stroke-width="1.4"/><circle cx="28" cy="32" r="3.2" fill="#fff" fill-opacity=".55"/>`);break;
    case 1:base.push(`<g class="flick">${P(A.flame)}</g>`);break;
    case 2:base.push(fire());break;
    case 3:base.push(P(A.bolt),sm(A.bolt,.55,'#fff',.3));break;
    case 4:k=.78;bk.push(ring(29));base.push(P(A.bolt),sm(A.bolt,.55,'#fff',.3));break;
    case 5:base.push(P(A.star),sm(A.star,.5,'#fff',.28));break;
    case 6:k=.74;bk.push(ring(29));base.push(P(A.star),sm(A.star,.5,'#fff',.28));break;
    case 7:base.push(P(A.shield),sm(A.shield,.72,'none',.5));break;
    case 8:base.push(P(A.shield),sm(A.shield,.72,'none',.5),sm(A.star,.4,L));break;
    case 9:base.push(P(A.crown),band);break;
    case 10:base.push(P(A.crown),band,gems,tips);break;
    case 11:base.push(P(A.gem),facets);break;
    case 12:k=.72;bk.push(ring(29));base.push(P(A.gem),facets);fr.push(spark(10,10,1.5),spark(54,52,1.2));break;
    case 13:k=.7;bk.push(wings());base.push(P(A.shield),sm(A.shield,.72,'none',.5));break;
    case 14:k=.62;bk.push(laurel());base.push(P(A.star),sm(A.star,.5,'#fff',.28));break;
    case 15:k=.64;bk.push(laurel());base.push(fire());break;
    case 16:k=.62;bk.push(laurel());base.push(P(A.crown),band,gems,tips);break;
    case 17:k=.58;bk.push(rays(),laurel());base.push(P(A.shield),sm(A.star,.45,L));break;
    case 18:k=.58;bk.push(wings());base.push(P(A.crown),band,gems,tips);fr.push(spark(8,8,1.6),spark(56,10,1.3),spark(32,3,1.1));break;
    /* secret golden badges: 200 twin flames, 300 spartan helm, 1000 legend */
    case 'x200':k=.62;bk.push(rays(),laurel());base.push(P(A.flame,M,tf(-11,.85)),P(A.flameIn,L,tf(-11,.85)),P(A.flame,M,tf(11,.85)),P(A.flameIn,L,tf(11,.85)));fr.push(spark(8,9,1.6),spark(56,12,1.3),spark(32,3,1.1));break;
    case 'x300':k=.6;bk.push(rays(),wings(),laurel());base.push(P(A.shield,D,tf(0,1.12)),P('M29 7h6c4 6 4 12 0 17h-6c-4-5-4-11 0-17z',L),P('M14 40a18 18 0 0 1 36 0v14h-9V46H23v8h-9z'),`<path d="M22 37h20v5H22z" fill="${D}"/>`);fr.push(spark(7,8,1.6),spark(57,9,1.3),spark(32,2.5,1.1));break;
    case 'x1000':k=.52;bk.push(rays(),`<circle cx="32" cy="34" r="31" fill="none" stroke="${L}" stroke-width="1.4" stroke-dasharray="2 3.2"/>`,wings(),laurel());base.push(P(A.gem,D,tf(0,1.15)),P(A.crown),band,gems,tips);fr.push(spark(6,6,1.8),spark(58,7,1.5),spark(32,2,1.2),spark(5,50,1.3),spark(59,52,1.3),spark(32,62,1.1));break;
    default:k=.5;bk.push(rays(),wings(),laurel());base.push(P(A.crown),band,gems,tips);fr.push(spark(7,7,1.7),spark(57,8,1.4),spark(32,2.5,1.2),spark(55,57,1.2));
  }
  if(typeof t==='number'&&t>=6&&t<18&&t!==12)fr.push(spark(9,11,1.2),spark(55,53,1.1));
  const g=k===1?base.join(''):`<g transform="translate(32 34) scale(${k}) translate(-32 -34)">${base.join('')}</g>`;
  return {k,svg:bk.join('')+g+fr.join('')};
}
const MILES=[{at:100,show:true},{at:200},{at:300},{at:365},{at:777},{at:1000}];
const msOf=l=>l>=1000?'1000':l>=777?'777':l>=365?'365':l>=300?'300':l>=200?'200':l>=100?'100':null;
/* milestone themes: wallpaper and accent colours change from day 100 on, light and dark */
const MTHEME={
  '100':{light:{accent:'#2a8fe8',accent2:'#38c0f0',b1:'#9fd8ff',b2:'#c8ecff',b3:'#a9b9ff',wall:'#e6f4ff'},dark:{accent:'#4db8ff',accent2:'#8fe3ff',b1:'#0f5a9c',b2:'#1b86b8',b3:'#2a3fa8',wall:'#041a2c'}},
  '200':{light:{accent:'#ff6a18',accent2:'#f0a000',b1:'#ffb089',b2:'#ffd88a',b3:'#ff9e7a',wall:'#fff0e0'},dark:{accent:'#ff7a2e',accent2:'#ffc04d',b1:'#c2431c',b2:'#a86a12',b3:'#8a2a10',wall:'#1c0d06'}},
  '300':{light:{accent:'#b3341f',accent2:'#c9782a',b1:'#e6a78a',b2:'#f0c9a0',b3:'#d99090',wall:'#f7e8dd'},dark:{accent:'#e04a30',accent2:'#e0a05a',b1:'#8a2a14',b2:'#7a4a1c',b3:'#5c1a1a',wall:'#160a08'}},
  '365':{light:{accent:'#f08a00',accent2:'#1d8fe8',b1:'#ffd45a',b2:'#8ad8ff',b3:'#ffb36a',wall:'#fff6e0'},dark:{accent:'#ffa31f',accent2:'#3aa8ff',b1:'#b86a00',b2:'#0f5fb0',b3:'#8a4a10',wall:'#07101e'}},
  '777':{light:{accent:'#12a06b',accent2:'#c79a00',b1:'#8fe3b5',b2:'#f3e28a',b3:'#8ee0c0',wall:'#e6f8ec'},dark:{accent:'#2ccf8c',accent2:'#f0c020',b1:'#0f7a4c',b2:'#7a6a10',b3:'#0c6a50',wall:'#05140c'}},
  '1000':{light:{accent:'#7a4bff',accent2:'#d99a00',b1:'#b9a0ff',b2:'#ffe08a',b3:'#ff9ae0',wall:'#efe8ff'},dark:{accent:'#9a73ff',accent2:'#ffc233',b1:'#4b2fa8',b2:'#7a5a10',b3:'#8a2a8a',wall:'#0a0618'}}
};
(function(){const v=o=>Object.entries(o).map(([k,x])=>`--${k}:${x}`).join(';');let css='';
  for(const [k,p] of Object.entries(MTHEME)){const d=v({...p.dark,'on-accent':'#ffffff'});
    css+=`.phone[data-lv="${k}"]{${v(p.light)}}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .phone[data-lv="${k}"]{${d}}}:root[data-theme="dark"] .phone[data-lv="${k}"]{${d}}`;}
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);})();
/* special awards: an ornate spinning-rim medal with the milestone badge inside, a sweeping shine and the day count */
const MED={'100':{a:'#e3f6ff',b:'#5aa7e6',r:'#1f5f9e'},'200':{a:'#ffe08a',b:'#ff6a18',r:'#8a2a00'},'300':{a:'#f4c28a',b:'#b3341f',r:'#5c0f18'},
  '365':{a:'#ffe9a3',b:'#ff9d1a',r:'#1d5fb0'},'777':{a:'#9bf9bf',b:'#d9a400',r:'#0a6b3c'},'1000':{a:'#fff1a8',b:'#7a4bff',r:'#3b1f8a'}};
function mileMedal(key,size,num){
  const m=MED[key],n=++bid,g='mr'+n,c='mc'+n,rib=`fill="${m.r}" stroke="rgba(255,255,255,.4)" stroke-width="1"`,dg=String(num).length;
  const pts=Array.from({length:32},(_,i)=>{const a=i*Math.PI/16,r=i%2?33:38;return (40+r*Math.sin(a)).toFixed(1)+','+(38-r*Math.cos(a)).toFixed(1);}).join(' ');
  return `<svg width="${size}" height="${Math.round(size*1.15)}" viewBox="0 0 80 92" aria-hidden="true" style="overflow:visible"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m.a}"/><stop offset=".55" stop-color="${m.b}"/><stop offset="1" stop-color="${m.r}"/></linearGradient><clipPath id="${c}"><circle cx="40" cy="38" r="31"/></clipPath></defs>
    <path d="M27 58 19 90 31 84 39 92 42 62z" ${rib}/><path d="M53 58 61 90 49 84 41 92 38 62z" ${rib}/>
    <g class="rimspin"><polygon points="${pts}" fill="${m.b}" fill-opacity=".55" stroke="${m.a}" stroke-width=".8" stroke-linejoin="round"/></g>
    <circle cx="40" cy="38" r="31" fill="url(#${g})" stroke="rgba(255,255,255,.8)" stroke-width="1.6"/>
    <circle cx="40" cy="38" r="27.5" fill="rgba(0,0,0,.38)" stroke="rgba(255,255,255,.35)"/>
    <g transform="translate(9 7)">${mileBadge(key,+key,62,false,'')}</g>
    <g clip-path="url(#${c})"><g transform="rotate(25 40 38)"><rect class="sweep" x="14" y="4" width="9" height="68" fill="#fff" opacity=".5"/></g></g>
    <rect x="${dg>2?22:26}" y="62" width="${dg>2?36:28}" height="16" rx="8" fill="#fff" fill-opacity=".96" stroke="${m.b}" stroke-width="1.2"/>
    <text x="40" y="70.5" text-anchor="middle" dominant-baseline="central" font-family="-apple-system,Segoe UI,system-ui,sans-serif" font-weight="800" font-size="${dg>3?11:13}" fill="#1b1a4a">${num}</text></svg>`;
}
const lockTile=s=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" style="display:block;margin:0 auto 2px"><circle cx="12" cy="12" r="11" fill="currentColor" opacity=".18"/><path d="${EMB.lock}" transform="translate(6 6) scale(.5)" fill="currentColor"/></svg>`;
/* milestone badges (100, 200, 300, 365, 777, 1000): hand-built, animated, each with its own colours and details */
function mileBadge(key,level,size,num,cls){
  const n=++bid,id=i=>i+n,u=i=>`url(#${id(i)})`;
  const lg=(i,a,b)=>`<linearGradient id="${id(i)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const rg=(i,a)=>`<radialGradient id="${id(i)}"><stop offset="0" stop-color="${a}" stop-opacity=".9"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>`;
  const ST='stroke="rgba(255,255,255,.75)" stroke-width="1.3" stroke-linejoin="round"';
  const sp=(x,y,s,c='#fff')=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="tw" d="M0-4 1-1 4 0 1 1 0 4-1 1-4 0-1-1z" fill="${c}"/></g>`;
  const glow=(i,r)=>`<circle class="pulse" cx="32" cy="34" r="${r}" fill="${u(i)}"/>`;
  const rays=(cnt,r1,r2,col,w,c2)=>{let o='';for(let i=0;i<cnt;i++){const a=i*2*Math.PI/cnt,r=i%2?r2-2.5:r2;
      o+=`<line x1="${(32+r1*Math.cos(a)).toFixed(1)}" y1="${(34+r1*Math.sin(a)).toFixed(1)}" x2="${(32+r*Math.cos(a)).toFixed(1)}" y2="${(34+r*Math.sin(a)).toFixed(1)}"/>`;}
    return `<g class="${c2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round">${o}</g>`;};
  const laurel=(col,r=26)=>{let o='';for(let i=0;i<8;i++){const th=(115+i*(130/7))*Math.PI/180,x=32+r*Math.cos(th),y=34-r*Math.sin(th),tan=Math.atan2(-Math.cos(th),-Math.sin(th))*180/Math.PI;
      o+=`<ellipse transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(tan+26).toFixed(0)})" rx="5.4" ry="2.3" fill="${col}"/>`;}
    return `<g stroke="rgba(255,255,255,.5)" stroke-width=".5">${o}<g transform="translate(64 0) scale(-1 1)">${o}</g></g>`;};
  const shine=(c,r,x,w)=>`<g clip-path="url(#${id(c)})"><g transform="rotate(25 32 34)"><rect class="sweep" x="${x}" y="6" width="${w}" height="56" fill="#fff" opacity=".55"/></g></g>`;
  const clip=(c,r)=>`<clipPath id="${id(c)}"><circle cx="32" cy="34" r="${r}"/></clipPath>`;
  const T={
    /* 100: platinum medallion, rotating ice rays, a shimmer sweeping over the face */
    '100':()=>[lg('a','#ffffff','#7fa9d6')+lg('b','#e3f6ff','#3fa4e0')+rg('g','#8fe3ff')+clip('c',19),
      glow('g',31)+rays(24,25,31,'#bfeaff',1.6,'rot')+laurel('#e8f7ff')
      +`<g class="rotr"><circle cx="32" cy="34" r="22.5" fill="none" stroke="#8fe3ff" stroke-width="1.2" stroke-dasharray="1.5 3.5"/></g>`
      +`<circle cx="32" cy="34" r="19" fill="${u('a')}" ${ST}/><circle cx="32" cy="34" r="15" fill="${u('b')}" stroke="#fff" stroke-opacity=".8"/>`
      +`<path d="M32 21l3.5 9.5L45 34l-9.5 3.5L32 47l-3.5-9.5L19 34l9.5-3.5z" fill="#fff" fill-opacity=".85"/>`
      +[[32,6],[58,34],[32,62],[6,34]].map(p=>`<path d="M${p[0]} ${p[1]-3}l2.5 3-2.5 3-2.5-3z" fill="#fff"/>`).join('')
      +shine('c',19,12,9)+sp(10,12,1.6,'#d8f3ff')+sp(54,14,1.3)+sp(52,55,1.5,'#d8f3ff')],
    /* 200: twin flames that flicker, embers rising, a gold ring with four gems */
    '200':()=>{const fl=(dx,del)=>`<g transform="translate(${32+dx} 36) scale(.8) translate(-32 -34)"><path class="flick" style="animation-delay:${del}s" d="${A.flame}" fill="${u('f')}" ${ST}/><path class="flick" style="animation-delay:${del}s" d="${A.flameIn}" fill="#fff6c9"/></g>`;
      return [lg('f','#fff3a8','#ff6a18')+lg('r','#ffe08a','#c77a00')+rg('g','#ff9a3d'),
        glow('g',31)+rays(20,25,31,'#ffc24a',1.8,'rot')+laurel('#ffd36a')+`<circle cx="32" cy="34" r="22" fill="none" stroke="${u('r')}" stroke-width="3"/>`
        +[0,90,180,270].map(a=>`<circle cx="${(32+22*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(34+22*Math.sin(a*Math.PI/180)).toFixed(1)}" r="2.4" fill="#fff" stroke="#c77a00" stroke-width=".8"/>`).join('')
        +fl(-9,0)+fl(9,-.55)
        +[[20,16,0],[44,18,-.8],[27,12,-1.5],[38,13,-2],[32,10,-.4]].map(e=>`<circle class="ember" cx="${e[0]}" cy="${e[1]}" r="1" fill="#ffd36a" style="animation-delay:${e[2]}s"/>`).join('')
        +sp(9,10,1.5,'#ffe08a')+sp(55,12,1.3,'#ffe08a')]},
    /* 300: bronze hoplon with a lambda, crossed spears, a swaying red plume, a shimmer */
    '300':()=>[lg('b','#f4c28a','#7a3b12')+lg('p','#ff6a5a','#9e1020')+lg('sp','#ffffff','#8d98a5')+rg('g','#ff7a45')+clip('c',20),
      glow('g',31)+`<g stroke="#d9b27c" stroke-width="2.2" stroke-linecap="round"><line x1="9" y1="57" x2="53" y2="13"/><line x1="55" y1="57" x2="11" y2="13"/></g>`
      +`<g transform="translate(54 12) rotate(45)"><path d="M0-8 3.2 2h-6.4z" fill="${u('sp')}" ${ST}/></g><g transform="translate(10 12) rotate(-45)"><path d="M0-8 3.2 2h-6.4z" fill="${u('sp')}" ${ST}/></g>`
      +laurel('#e0a96d',27)
      +`<g class="sway">${[-3,-2,-1,0,1,2,3].map(i=>`<ellipse cx="32" cy="9" rx="2.6" ry="8.5" fill="${u('p')}" transform="rotate(${i*13} 32 17)" stroke="rgba(255,255,255,.4)" stroke-width=".5"/>`).join('')}</g>`
      +`<circle cx="32" cy="34" r="20" fill="${u('b')}" ${ST}/><circle cx="32" cy="34" r="15.5" fill="none" stroke="#5b2a0c" stroke-opacity=".7" stroke-width="1.6"/>`
      +`<path d="M32 21 23 46h5l4-13 4 13h5z" fill="#3a1a08" fill-opacity=".85"/>`
      +shine('c',20,12,8)+sp(8,26,1.4,'#ffd2a0')+sp(56,28,1.4,'#ffd2a0')+sp(32,60,1.2,'#ffd2a0')],
    /* 365: a sun with spinning rays, a planet orbiting it, a ring of twelve months */
    '365':()=>[lg('s','#fff3a8','#ff9d1a')+lg('e','#8aeeff','#1d7fe0')+rg('g','#ffd45a')+lg('r','#b5ecff','#2a8fe8'),
      glow('g',31)+`<circle cx="32" cy="34" r="27" fill="none" stroke="${u('r')}" stroke-width="1.6" opacity=".9"/>`
      +Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<circle cx="${(32+27*Math.cos(a)).toFixed(1)}" cy="${(34+27*Math.sin(a)).toFixed(1)}" r="1.7" fill="#fff"/>`;}).join('')
      +`<g class="rot" style="animation-duration:26s">${Array.from({length:12},(_,i)=>`<path d="M-2.2-13 0-18.5 2.2-13z" transform="translate(32 34) rotate(${i*30})" fill="#ffc43d"/>`).join('')}</g>`
      +`<circle cx="32" cy="34" r="12.5" fill="${u('s')}" ${ST}/>`
      +`<circle cx="32" cy="34" r="21.5" fill="none" stroke="#fff" stroke-opacity=".3" stroke-dasharray="1.5 2.5"/>`
      +`<g class="orb"><circle cx="32" cy="12.5" r="3.4" fill="${u('e')}" stroke="#fff" stroke-opacity=".9" stroke-width="1"/><circle cx="30.8" cy="11.3" r="1" fill="#fff" opacity=".8"/></g>`
      +[[32,5],[59,34],[32,63],[5,34]].map(p=>`<path d="M${p[0]} ${p[1]-3.2}l2.4 3.2-2.4 3.2-2.4-3.2z" fill="#ffd45a" ${ST}/>`).join('')+sp(11,12,1.5,'#b5ecff')+sp(53,55,1.5,'#ffe08a')],
    /* 777: a four-leaf clover pulsing inside a gold ring, seven stars circling it */
    '777':()=>{const leaf=r=>`<g transform="rotate(${r} 32 34)"><path d="M32 33C24 26 21 16 27 12.5c3-1.8 5 .5 5 3 0-2.5 2-4.8 5-3 6 3.5 3 13.5-5 20.5z" fill="${u('l')}" ${ST}/><path d="M32 31V17" stroke="#fff" stroke-opacity=".55" stroke-width=".8" fill="none"/></g>`;
      return [lg('l','#9bf9bf','#0e9a58')+lg('g','#fff1a8','#e0a000')+rg('h','#7dffb0'),
        glow('h',31)+`<g class="orb" style="animation-duration:22s">${Array.from({length:7},(_,i)=>{const a=i*2*Math.PI/7-Math.PI/2;return `<path d="${A.star}" transform="translate(${(32+26*Math.cos(a)).toFixed(1)} ${(34+26*Math.sin(a)).toFixed(1)}) scale(.2) translate(-32 -31)" fill="${u('g')}" stroke="#fff" stroke-width="2.4"/>`;}).join('')}</g>`
        +`<circle cx="32" cy="34" r="21" fill="none" stroke="${u('g')}" stroke-width="2.4"/>`
        +`<path d="M33 42c0 7 3 10 8 12" stroke="#0e9a58" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
        +`<g class="pulse">${leaf(0)+leaf(90)+leaf(180)+leaf(270)}</g>`
        +`<circle cx="32" cy="34" r="3.2" fill="${u('g')}" ${ST}/>`+sp(9,14,1.6,'#9bf9bf')+sp(55,13,1.3,'#fff1a8')+sp(54,56,1.5,'#9bf9bf')+sp(10,54,1.2,'#fff1a8')]},
    /* 1000: flapping wings, a crown on a gem, two crossing orbits, slow golden rays, a purple halo */
    '1000':()=>{const wing=`<g class="flapL"><g transform="translate(26 36) scale(1.3) translate(-18 -33)"><path d="${A.wing}" fill="${u('wd')}" ${ST}/><path d="${A.wing}" transform="translate(3 -1) scale(.9)" fill="${u('w')}" ${ST}/></g></g>`;
      return [lg('c','#fff1a8','#e8a200')+lg('w','#ffffff','#cdbcff')+lg('wd','#a78bfa','#4b2fa8')+rg('g','#b48cff')+lg('gm','#ff9ae0','#7a4bff'),
        glow('g',32)+rays(16,27,33,'#ffe08a',1.6,'rot')
        +`<g class="orb" style="animation-duration:12s"><ellipse cx="32" cy="34" rx="30" ry="10" fill="none" stroke="#d9c7ff" stroke-width=".9" opacity=".8"/><circle cx="62" cy="34" r="1.9" fill="#fff"/></g>`
        +`<g transform="rotate(58 32 34)"><g class="orbr" style="animation-duration:16s"><ellipse cx="32" cy="34" rx="30" ry="10" fill="none" stroke="#d9c7ff" stroke-width=".9" opacity=".8"/><circle cx="2" cy="34" r="1.9" fill="#fff"/></g></g>`
        +wing+`<g transform="translate(64 0) scale(-1 1)">${wing}</g>`
        +`<g transform="translate(32 40) scale(.8) translate(-32 -34)"><path d="${A.gem}" fill="${u('gm')}" ${ST}/><path d="M8 28h48M20 14l12 14 12-14M32 28v28" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/></g>`
        +`<g transform="translate(32 31) scale(.66) translate(-32 -34)"><path d="${A.crown}" fill="${u('c')}" ${ST}/><rect x="8" y="45" width="48" height="9" rx="3.5" fill="#6a3fd8" stroke="rgba(255,255,255,.6)"/>${[18,32,46].map(x=>`<circle cx="${x}" cy="49.5" r="2.6" fill="#fff"/>`).join('')}${[[4,18],[32,8],[60,18]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="#ff9ae0" ${ST}/>`).join('')}</g>`
        +`<g transform="translate(32 5) scale(.14) translate(-32 -31)"><path d="${A.star}" fill="${u('c')}" stroke="#fff" stroke-width="5"/></g>`
        +sp(6,8,1.8)+sp(58,9,1.5)+sp(4,50,1.4,'#d9c7ff')+sp(60,52,1.4,'#d9c7ff')+sp(32,61,1.2,'#ffe08a')]}
  };
  const [defs,art]=T[key](),dg=String(level).length;
  const plate=num?`<circle cx="32" cy="37" r="14" fill="#fff" fill-opacity=".95"/><text x="32" y="37.5" text-anchor="middle" dominant-baseline="central" font-family="-apple-system,Segoe UI,system-ui,sans-serif" font-weight="800" font-size="${dg>3?10:dg>2?12.5:16}" fill="#1b1a4a">${level}</text>`:'';
  return `<svg class="${cls||''}" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" style="overflow:visible"><defs>${defs}</defs>${art}${plate}</svg>`;
}
function badge(level,size,num,cls){
  const ms=level>=1000?'1000':level>=777?'777':level>=365?'365':level>=300?'300':level>=200?'200':level>=100?'100':null;
  if(ms)return mileBadge(ms,level,size,num,cls);
  const id='bg'+(++bid),t=Math.min(19,Math.floor(level/5)),P=PALS[S.pal],h=(P.hue+t*P.step+360)%360,s=Math.round(P.s0+t*P.s1),l=74-t*1.6;
  const c=`hsl(${h} ${s}% ${l}%)`,c2=`hsl(${h} ${s}% ${Math.min(92,l+18)}%)`,c3=`hsl(${h} ${s}% ${Math.max(20,l-20)}%)`;
  const sec=level>=1000?'x1000':level>=300?'x300':level>=200?'x200':null,G=sec?['#f2b705','#ffe9a3','#8a5a00']:[c,c2,c3];
  const {k,svg}=tierArt(sec||t,`url(#${id})`,G[1],G[2]);
  const pr=Math.round(16*(.72+.28*k)),fs=((String(level).length>3?10:String(level).length>2?13:String(level).length>1?18:21)*pr/16).toFixed(1);
  const plate=num?`<circle cx="32" cy="37" r="${pr}" fill="#fff" fill-opacity=".95"/><text x="32" y="37.5" text-anchor="middle" dominant-baseline="central" font-family="-apple-system,Segoe UI,system-ui,sans-serif" font-weight="800" font-size="${fs}" fill="#1b1a4a">${level}</text>`:'';
  return `<svg class="${cls||''}" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${G[1]}"/><stop offset=".55" stop-color="${G[0]}"/><stop offset="1" stop-color="${G[2]}"/></linearGradient><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="${id}r"><stop offset="0" stop-color="${G[1]}" stop-opacity=".9"/><stop offset="1" stop-color="${G[1]}" stop-opacity="0"/></radialGradient></defs>${svg}${plate}</svg>`;
}
/* achievement medals: each goal has its own emblem and frame shape */
const EMB={
  steps:'M8 4c2 0 3.2 2 3.2 4.6S10 13 8 13 4.8 11 4.8 8.6 6 4 8 4zM5.5 15h5v1.6a2.5 2.5 0 0 1-5 0zM16 8c2 0 3.2 2 3.2 4.6S18 17 16 17s-3.2-2-3.2-4.4S14 8 16 8zM13.5 19h5v1.6a2.5 2.5 0 0 1-5 0z',
  book:'M3 5h6a3 3 0 0 1 3 3v12a3 3 0 0 0-3-3H3zM21 5h-6a3 3 0 0 0-3 3v12a3 3 0 0 1 3-3h6z',
  drop:'M12 2.5c4.2 5 6.5 8.4 6.5 11.7a6.5 6.5 0 0 1-13 0C5.5 10.9 7.8 7.5 12 2.5z',
  dumb:'M2 9h2v6H2zM5 6h2.5v12H5zM16.5 6H19v12h-2.5zM20 9h2v6h-2zM7.5 11h9v2h-9z',
  moon:'M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z',
  double:'M12 2l9 8H3zM12 11l9 8H3z',
  helm:'M4 14a8 8 0 0 1 16 0v6h-4.5v-4h-7v4H4zM11 2h2v3h-2z',
  legend:'M3 17 2 7l5 3.5L12 3l5 7.5L22 7l-1 10zM4 19h16v2H4z',
  sun:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 1h2v3h-2zM11 20h2v3h-2zM1 11h3v2H1zM20 11h3v2h-3zM4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4zM16.3 17.7l1.4-1.4 2.1 2.1-1.4 1.4zM4.2 18.4l2.1-2.1 1.4 1.4-2.1 2.1zM16.3 6.3l2.1-2.1 1.4 1.4-2.1 2.1z',
  clover:'M8.2 7.5a3.8 3.8 0 1 0 7.6 0 3.8 3.8 0 1 0-7.6 0zM12.7 12a3.8 3.8 0 1 0 7.6 0 3.8 3.8 0 1 0-7.6 0zM8.2 16.5a3.8 3.8 0 1 0 7.6 0 3.8 3.8 0 1 0-7.6 0zM3.7 12a3.8 3.8 0 1 0 7.6 0 3.8 3.8 0 1 0-7.6 0z',
  lock:'M7.5 10V7a4.5 4.5 0 0 1 9 0v3h-2V7a2.5 2.5 0 0 0-5 0v3zM5 10.5h14a1.5 1.5 0 0 1 1.5 1.5v7.5A1.5 1.5 0 0 1 19 21H5a1.5 1.5 0 0 1-1.5-1.5V12A1.5 1.5 0 0 1 5 10.5z'
};
const HEXP='40,5 70,21.5 70,54.5 40,71 10,54.5 10,21.5';
const SCAL=(()=>{const p=[];for(let i=0;i<24;i++){const a=i*Math.PI/12,r=i%2?29:34;p.push((40+r*Math.sin(a)).toFixed(1)+','+(38-r*Math.cos(a)).toFixed(1));}return p.join(' ');})();
const frameEl=(f,x)=>f==='hex'?`<polygon points="${HEXP}" ${x}/>`:f==='scal'?`<polygon points="${SCAL}" ${x}/>`:f==='shield'?`<path d="M40 5 70 15v21c0 19-13 31-30 39C23 67 10 55 10 36V15z" ${x}/>`:`<circle cx="40" cy="38" r="32" ${x}/>`;
function medal(emb,frame,size,num,gold){
  const gc=gold?['#ffe9a3','#f2b705','#a86f00']:['color-mix(in srgb,var(--accent2) 60%,#fff)','var(--accent2)','var(--accent)'],id='mg'+(++bid),sp=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="tw" d="M0-4 1-1 4 0 1 1 0 4-1 1-4 0-1-1z" fill="#fff"/></g>`;
  const rb=`style="fill:${gold?'#8a5a00':'color-mix(in srgb,var(--accent2) 65%,#000)'}" stroke="rgba(255,255,255,.35)" stroke-width="1"`;
  return `<svg width="${size}" height="${Math.round(size*1.15)}" viewBox="0 0 80 92" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:${gc[0]}"/><stop offset=".5" style="stop-color:${gc[1]}"/><stop offset="1" style="stop-color:${gc[2]}"/></linearGradient></defs>
    <path d="M27 58 19 90 31 84 39 92 42 62z" ${rb}/><path d="M53 58 61 90 49 84 41 92 38 62z" ${rb}/>
    ${frameEl(frame,`fill="url(#${id})" stroke="rgba(255,255,255,.65)" stroke-width="1.6" stroke-linejoin="round"`)}
    <g transform="translate(40 38) scale(.8) translate(-40 -38)">${frameEl(frame,'fill="rgba(0,0,0,.24)" stroke="rgba(255,255,255,.45)" stroke-width="1.4" stroke-linejoin="round"')}</g>
    <g transform="translate(28 13)" fill="#fff"><path d="${EMB[emb]}"/></g>
    <rect x="${String(num).length>2?23:26}" y="46" width="${String(num).length>2?34:28}" height="16" rx="8" fill="#fff" fill-opacity=".95"/>
    <text x="40" y="54.5" text-anchor="middle" dominant-baseline="central" font-family="-apple-system,Segoe UI,system-ui,sans-serif" font-weight="800" font-size="${String(num).length>2?11:13}" fill="#1b1a4a">${num}</text>${sp(16,14,1.4)}${sp(66,24,1.1)}</svg>`;
}
