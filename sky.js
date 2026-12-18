// Celestial bookplate and the lake frontispiece. Keep the stars fixed across visits.
(() => {
  let seed = 1812;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function draw(el, lake) {
    const id = lake ? 'water' : 'ink';
    const shapes = [];
    function line(d, opacity=.5, width=1) {
      shapes.push(`<path d="${d}" stroke="currentColor" fill="none" opacity="${opacity}" stroke-width="${width}"/>`);
    }
    function dot(x,y,r,a=1) {
      shapes.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" opacity="${a}"/>`);
    }
    for (let i=0;i<500;i++) {
      const x=random()*1000, y=random()*(lake?425:700);
      dot(x,y,random()*1.35,.2+random()*.8);
      if(i%38===0) line(`M${x-5} ${y}h10m-5 -7v14`,.7);
    }
    const cy=lake?242:350;
    for(const r of [250,256,309]) line(`M${500-r} ${cy}a${r} ${r} 0 1 1 ${2*r} 0`+(lake?'':`a${r} ${r} 0 1 1 -${2*r} 0`),.36);
    for(let i=0;i<180;i++) {
      const a=i*Math.PI/90,x=Math.cos(a),y=Math.sin(a);
      if(lake&&y>0)continue;
      const l=i%10?4:14;
      line(`M${500+257*x} ${cy+257*y}l${x*l} ${y*l}`,.55);
    }
    if(!lake){
      for(const rot of [-18,18])shapes.push(`<ellipse cx="500" cy="350" rx="452" ry="142" transform="rotate(${rot} 500 350)" stroke="currentColor" fill="none" opacity=".38"/>`);
      for(const a of [.28,2.32,3.6,5.49]) dot(500+253*Math.cos(a),350+253*Math.sin(a),5);
      shapes.push('<path fill="currentColor" d="M516 122a29 29 0 1 1-37-43 32 32 0 1 0 37 43"/>');
      line("M500 573v60M486 603h28",1,2);
    }else{
      dot(500,242,82);
      for(let layer=0;layer<4;layer++){
        let d='M0 445';
        for(let x=0;x<=1000;x+=4){
          const h=435-(.36-layer*.083)*Math.abs(x-500)-Math.abs(30*Math.sin(x/62+layer)+14*Math.cos(x/26)+6*random());
          d+='L'+x+' '+h.toFixed(1);
        }
        shapes.push(`<path d="${d}L1000 445Z" fill="${['#475977','#2c405a','#192f49','#101f34'][layer]}" stroke="#b8b197" stroke-width=".7"/>`);
      }
      for(let i=0;i<900;i++){
        const y=random()*260, x=i%2?random()*1000:500+(random()-.5)*(80+y*.8);
        line(`M${x} ${445+y}h${random()*38}`,i%2?.2:random()*.84,random()*2);
      }
    }
    el.innerHTML=`<svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid ${lake?'slice':'meet'}" width="100%" height="100%"><defs><radialGradient id="${id}"><stop stop-color="#6286a6" stop-opacity=".24"/><stop offset="1" stop-color="#6286a6" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#${id})"/>${shapes.join('')}</svg>`;
  }
  document.querySelectorAll('.orrery,.lake').forEach(el=>draw(el,el.classList.contains('lake')));
})();
