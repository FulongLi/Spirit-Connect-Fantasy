// Positions are compositional, in fractions of the atlas. Radii are illustrative.
const bodies = {
  sun:[-.045,.54,125,'#ffba59'],
  mercury:[.108,.44,5,'#b8a693'],
  venus:[.167,.66,11,'#f1b174'],
  earth:[.245,.53,21,'#4e99d5'],
  moon:[.303,.397,10,'#e1dcd0'],
  mars:[.383,.69,10,'#d07552'],
  belt:[.494,.49,0,'#e9bc82'],
  jupiter:[.62,.37,40,'#e1b897'],
  saturn:[.767,.63,27,'#e2c087'],
  uranus:[.873,.32,15,'#99e0de'],
  neptune:[.95,.56,14,'#497eda']
};
function paint(canvas) {
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const d=Math.min(devicePixelRatio,2.5),s=Math.min(w/1040,h/280);
  canvas.width=w*d;canvas.height=h*d;
  const c=canvas.getContext('2d');
  c.scale(d,d);
  let seed=2096;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function disc(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();
  }
  function glow(x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,'transparent');disc(x,y,r,g);
  }
  function oval(x,y,rx,ry,angle,color,width=1,start=0,end=2*Math.PI){
    c.beginPath();c.ellipse(x,y,rx,ry,angle,start,end);
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  glow(w*.54,h*.1,w*.45,'#25426088');
  glow(0,h*.54,w*.31,'#ec904c78');
  for(let i=0;i<w*1.18;i++){
    const x=w*rand(),y=h*rand(),r=rand()**5;
    disc(x,y,.27+r*.68,'rgba(229,235,255,'+(.16+.65*rand())+')');
    if(r>.92)glow(x,y,4,'#b5dcff55');
  }
  const ox=bodies.sun[0]*w,oy=bodies.sun[1]*h;
  for(const [id,[u,v,r,colour]] of Object.entries(bodies)){
    const x=u*w,y=(w<550&&id==='saturn'?.82:v)*h;
    const R=Math.max(r*s,r*(id==='sun'?.33:.5));
    const orbit=Math.hypot(x-ox,(y-oy)*1.15);
    if(id==='moon'){
      oval(.245*w,.53*h,Math.hypot(w*.058,h*.133),Math.hypot(w*.058,h*.133),0,'#b8d8ec42');
    } else if(id==='belt'){
      for(let i=0;i<1600;i++){
        const dy=(rand()-.5)*h*1.15;
        if(Math.abs(dy)*1.15>=orbit)continue;
        const dx=Math.sqrt(orbit**2-(dy*1.15)**2)+(rand()+rand()+rand()-1.5)*w*.048;
        disc(ox+dx,oy+dy,(.22+rand()**4*1.95)*Math.max(s,.6),'rgba(234,201,153,'+(.16+rand()*.72)+')');
      }
      glow(x,y,18,'#ffd28788');disc(x,y,4,'#f5d498');disc(x+1,y+1,3,'#926e50');
      continue;
    } else if(id!=='sun')oval(ox,oy,orbit,orbit/1.15,0,'#bcd5eb36',.85);
    c.save();c.translate(x,y);
    const rings=a=>{
      for(let i=35;i<58;i+=.7)if(i<46||i>48)
        oval(0,0,R*i/27,R*i/120,-.35,'rgba(255,222,167,'+(.14+.4*rand())+')',Math.max(.5,s),a,a+Math.PI);
    };
    if(id==='saturn')rings(Math.PI);
    if(id==='sun'){
      glow(0,0,R*1.78,'#ff8c19');glow(0,0,R*1.28,'#ffca59');
      oval(0,0,R+1,R+1,0,'#fff6b8',3);
    }else glow(0,0,R*1.6,colour+'75');
    c.save();
    disc(0,0,R,colour);c.clip();c.rotate(id==='saturn'?-.35:.16);
    if(['jupiter','saturn','venus'].includes(id)){
      for(let i=-1;i<1;i+=.02){
        c.fillStyle='rgba(114,54,30,'+(.16+.13*Math.sin(i*18)+rand()*.12)+')';
        c.fillRect(-R,i*R,R*2,R*.025);
        if(Math.cos(i*19)>.48){c.fillStyle='#fff4d965';c.fillRect(-R,i*R,R*2,R*.023)}
      }
      if(id==='jupiter'){oval(-R*.24,R*.35,R*.19,R*.08,0,'#ffdcac',2);disc(-R*.24,R*.35,R*.08,'#b35b34')}
    }
    if(id==='earth'||id==='sun'){
      for(let i=0;i<(id==='sun'?6000:680);i++){
        const a=rand()*2-1,b=rand()*2-1;
        const land=Math.sin(a*8+b*3)+Math.cos(b*9)+Math.cos(11*a-4*b);
        if(id==='sun')disc(a*R,b*R,R*rand()*.042,land>0?'#ffed8f56':'#f06b1233');
        else if(land>.6||rand()<.35)disc(a*R,b*R,R*rand()*.14,land>.6?'#9ea981b0':'#f5faff88');
      }
    }else for(let i=0;i<230;i++)disc((rand()*2-1)*R,(rand()*2-1)*R,R*rand()*(id==='moon'?.19:.07),'#291e2526');
    const g=c.createRadialGradient(-R*.68,-R*.34,0,0,0,R*1.16);
    if(id==='sun'){g.addColorStop(0,'#fffbba99');g.addColorStop(.81,'#ff980700');g.addColorStop(1,'#fffbcf')}
    else{
      g.addColorStop(0,'#fffce27d');g.addColorStop(.42,'#10152708');
      g.addColorStop(.79,'#030918d9');g.addColorStop(1,'#060d19');
    }
    disc(0,0,R,g);c.restore();
    if(id==='saturn')rings(0);
    c.restore();
  }
}
export function solarAtlas(root,books,selected,lang,select){
  const en=lang==='en';
  root.className='solar-atlas';
  root.innerHTML='<canvas aria-hidden="true"></canvas>';
  const canvas=root.firstChild;
  root.setAttribute('role','group');
  root.setAttribute('aria-label',en?'Solar System story map':'太阳系故事地图');
  const caption=document.createElement('div');
  caption.className='solar-caption';
  caption.textContent=en?'SOLAR SYSTEM   /   STORY ATLAS':'太阳系   /   故事星图';
  root.append(caption);
  for(const book of books){
    const {body,name,below}=book.location;
    const [x,y]=bodies[body];
    const button=document.createElement('button');
    button.type='button';
    button.className='solar-port'+(below?' south':'');
    button.style.left=x*100+'%';button.style.top=y*100+'%';
    button.setAttribute('aria-pressed',String(book===selected));
    button.innerHTML='<i></i><span><small>'+name[lang]+'</small>'+book.title[lang]+'</span>';
    button.onclick=()=>select(book);
    root.append(button);
  }
  root.observer?.disconnect();
  root.observer=new ResizeObserver(()=>paint(canvas));
  root.observer.observe(canvas);
}
