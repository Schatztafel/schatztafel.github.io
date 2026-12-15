// Time-based 8 s loops; coordinates relative to a 1000 x 562.5 scene.
function classroomMotion(c,scene,seconds){
 const pi=Math.PI,tau=2*pi,t=(seconds%8)/8,a=t*tau,{sin,cos,abs,pow}=Math
 let state=17+scene*113
 const r=()=>((state=state*16807%2147483647)/2147483647)
 function dot(x,y,R,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,R,0,tau);c.fill()
 }
 function glow(x,y,R,col){
  const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');dot(x,y,R,g)
 }
 function line(x,y,X,Y,color,w=1){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 function leaf(){
  let pal=[['#ffda45','#ec6a0d'],['#ff9141','#ad2517'],['#ffc63d','#bb4714'],['#ff6231','#9d1c16']][Math.floor(r()*4)]
  const g=c.createLinearGradient(-18,-16,10,14);g.addColorStop(0,pal[0]);g.addColorStop(1,pal[1])
  const path=new Path2D('M0 14 Q-6 10 -16 13 L-14 8 -24 0 -19 -1 -20 -10 -10 -6 -11 -17 -6 -14 0 -26 6 -14 10 -17 9 -5 19 -11 18 -3 24 -2 14 8 16 13 Q7 10 0 14Z')
  c.shadowColor='#491e0938';c.shadowBlur=4;c.shadowOffsetY=3;c.fillStyle=g;c.fill(path);c.shadowColor='transparent'
  c.save();c.clip(path)
  const sheen=c.createLinearGradient(-7,1,18,0);sheen.addColorStop(0,'#ffa80000');sheen.addColorStop(.33,'#fff6b589');sheen.addColorStop(.36,'#861f113d');sheen.addColorStop(1,'#ab26001c')
  c.fillStyle=sheen;c.fillRect(-21,-28,43,51);c.restore();c.lineWidth=.85;c.strokeStyle='#8c401981';c.stroke(path)
  line(0,14,0,-23,'#ffe780b0',1.3);line(0,14,2,23,'#8e4a1f',1.6)
  for(const s of [-1,1]){line(0,9,s*18,-8,'#ffec9ca1');line(0,8,13*s,10,'#ffc982a3');line(0,0,s*7,-13,'#fff2b365')}
 }
 function butterfly(i){
  const [outside,inside]=[['#fc7c16','#ffe866'],['#2680c8','#8bf5fe'],['#e74f6b','#ffca90'],['#7441c4','#f39fff']][i%4]
  const b=a*(13+i)+i*3+sin(a*4+i)*.9
  for(const s of [-1,1]){
   c.save();c.scale(s*(.19+.81*(.5+.5*cos(b))),1)
   const g=c.createLinearGradient(0,0,29,-18);g.addColorStop(0,inside);g.addColorStop(1,outside)
   const wing=new Path2D('M0 2 C7 -23 42 -35 34 -13 Q30 0 18 2 C36 16 11 31 1 7Z')
   c.shadowColor='#39152752';c.shadowBlur=4;c.shadowOffsetY=2;c.fillStyle=g;c.fill(wing);c.lineWidth=2.4;c.strokeStyle='#402938';c.stroke(wing);c.shadowColor='transparent'
   c.save();c.clip(wing);glow(14,-12,17,'#ffffbe96');c.restore()
   for(let [x,y] of [[28,-22],[33,-15],[28,-5],[18,2],[22,14],[12,18]])line(1,3,x,y,'#43283d94',.9)
   for(let [x,y] of [[28,-18],[29,-12],[26,-7],[19,10],[14,14]])dot(x,y,1.8,'#fff7d9')
   c.restore();line(0,-6,s*5,-15,'#312536',1)
  }
  c.fillStyle='#372936';c.beginPath();c.ellipse(0,2,2.4,11,0,0,tau);c.fill();dot(0,-8,2.8,'#342537')
 }
 c.save();c.lineCap='round'
 if(scene===0||scene===7){
  const party=scene===7
  for(let i=0;i<(party?70:34);i++){
   const k=r()*tau,z=r(),p=(r()+t*(z>.98?2:1))%1
   const x=(party?r()*1070-35:(i%3===0?r()*165:i%3===1?855+r()*150:r()*890+45))+44*sin(a*2+k)+20*sin(a*3+k*3),y=-40+p*650+8*sin(a*4+k)
   c.save();c.translate(x,y);c.globalAlpha=.72+.28*z
   c.rotate(k+a*(1+i%2)+.9*sin(a*2+k));let size=.37+.75*z
   c.scale(size*(.22+.78*abs(cos(a*3+k))),size)
   if(party){
    c.shadowColor='#6031293d';c.shadowBlur=5;c.shadowOffsetY=3;c.fillStyle=['#fd5050','#ffa820','#3056b2','#1fb297','#f24694','#9c56c8'][i%6]
    c.fillRect(-6,-10,12,20);c.fillStyle='#ffffff57';c.fillRect(-6,-10,4,20)
   }else leaf()
   c.restore()
  }
 }
 if(scene===1){
  c.save();c.globalCompositeOperation='screen'
  for(let [x,y] of [[80,296],[198,298],[262,205],[342,298]]){
   c.globalAlpha=.50+.18*sin(2*a+x)+.11*cos(a*3+2*x)
   glow(x,y,64,'#ffb239c4')
  }
  c.restore()
  for(let i=0;i<171;i++){
   const z=r()**2,phase=r()*tau,p=(r()+t*(z>.7?2:1))%1
   const x=r()*1100-50+(12+24*z)*cos(a*(1+i%2)+phase)+10*sin(a*4+phase)
   const y=p*620-25+6*sin(phase+a*3)
   c.globalAlpha=.43+z*.45+.09*sin(phase+a*2)
   const size=1.1+z*3.65
   if(z>.68)glow(x,y,size*2.7,'#ffffffaa')
   dot(x,y,size,'#fff')
  }
 }
 if(scene===2){
  c.save();c.translate(-41,15)
  c.save();c.globalCompositeOperation='screen'
  glow(205,352,180+12*sin(a*9),'#ff721994')
  glow(204,389,97+9*cos(a*7),'#ff6600d4')
  c.translate(209,494);c.scale(1,.21);glow(0,0,151+10*sin(a*8),'#ffae5780');c.restore()
  // Advect layered, periodic noise through a bed of hot coals.
  const fire=classroomMotion.fire||(classroomMotion.fire=document.createElement('canvas'))
  if(fire.width!==186){fire.width=186;fire.height=155}
  const fc=fire.getContext('2d'),im=fc.createImageData(186,155),pixels=im.data
  const hash=(x,y)=>{let b=Math.imul(x,737987)+Math.imul(y,213613);b=Math.imul(b^(b>>>15),1048693);return ((b^(b>>>12))&65535)/32768-1}
  function noise(x,y,period){
   const u=Math.floor(x),v=Math.floor(y),v1=v%period,v2=(v+1)%period
   let dx=x-u,dy=y-v;dx=dx*dx*(3-2*dx);dy=dy*dy*(3-2*dy)
   return (1-dy)*((1-dx)*hash(u,v1)+dx*hash(u+1,v1))+dy*((1-dx)*hash(u,v2)+dx*hash(u+1,v2))
  }
  for(let j=0;j<155;j++){
   let h=(145-j)/135
   for(let i=0;i<186;i++){
    const x=(i-93)/80
    const u=i/24+noise(i/43,j/47+t*28,28)*(.32+h*.68)+h*.55*sin(a*3+4*h)
    const v=j/44+t*32
    let n=noise(u,v,32)+.49*noise(u*2.15,v*2,64)+.25*noise(u*4,v*4,128)+.09*noise(u*8,v*8,256)
    let w=.72-h*1.04-x*x*.60+n*(.25+.21*h)+.06*sin(a*9+2*x)+.07*sin(i*.27+h*5)-.28*abs(sin(i*.095+h*4+n*.4))
    if(w<=0)continue
    let k=4*(j*186+i)
    pixels[k]=255;pixels[k+1]=23+w*535;pixels[k+2]=Math.max(0,w-.21)*603;pixels[k+3]=Math.min(255,j*12,w*1460,Math.max(0,(153-j-9*abs(x)+n*7)*22))
   }
  }
  fc.putImageData(im,0,0)
  c.save();c.globalCompositeOperation='screen';c.drawImage(fire,122,276,172,121);c.restore()
  for(let i=0;i<17;i++){
   const p=(r()+t*(4+i%3))%1,x=153+r()*105+10*sin(3*a+i),y=376-p*96
   c.globalAlpha=sin(pi*p);glow(x,y,6,'#ff9300');dot(x,y,1.5,'#ffef9d')
  }
  c.restore()
  c.save()
  c.beginPath();c.moveTo(419,331);c.lineTo(410,178);c.quadraticCurveTo(421,143,439,120)
  c.bezierCurveTo(533,21,712,41,777,113);c.lineTo(801,197);c.lineTo(781,331);c.closePath();c.clip()
  for(let i=0;i<72;i++){
   const k=r()*tau,x=411+r()*384+8*sin(k+a*2),y=38+((r()+t)%1)*293
   if(abs(x-508)>7&&abs(x-625)>10&&abs(x-746)>7&&abs(y-166)>7)dot(x,y,1+r()*1.95,'#ffffffcd')
   else r()
  }
  c.restore()
  c.save();c.globalCompositeOperation='screen'
  for(const [x,y] of [[61,161],[306,169],[956,169],[924,264],[883,300],[992,357],[868,246],[953,94],[929,37],[899,354]]){
    const p=r()*tau;c.globalAlpha=.44+.26*cos(a*(2+x%3)+p)+.12*sin(a*7+p)
    glow(x,y,34,'#ffb32fbd')
  }
  c.restore()
 }
 if(scene===3){
  for(let i=0;i<5;i++){
   let k=i*2.18,bx=[156,794,544,905,262][i],by=[340,141,100,362,157][i]
   let x=bx+(i===2?190:83)*sin(a+k)+19*sin(a*3+k),y=by+48*cos(a*2+k)+11*sin(a*5+k)+4*sin(a*13+k)
   c.save();c.translate(x,y);c.rotate(.65*cos(a+k)+sin(a*3+k)*.34)
   let s=[1.11,.78,.62,.9,.57][i];c.scale(s,s);butterfly(i);c.restore()
  }
 }
 if(scene===4){
  c.globalCompositeOperation='screen'
  for(let i=0;i<73;i++){
   const z=r(),k=r()*tau,x=r()*1000+27*sin(k+a)+9*sin(a*3+i),y=120+r()*420+25*cos(k+2*a)
   const pulse=.5+.5*sin(a*(2+i%3)+k)
   c.globalAlpha=.08+.92*pulse**1.5
   glow(x,y,12+z*27,'#ffcc2aa9');glow(x,y,6+z*7,'#f5ff50');dot(x,y,1.1+z*2.6,'#fffeb5')
  }
 }
 if(scene===5){
  c.save();c.globalCompositeOperation='screen'
  for(let i=0;i<11;i++){
   const x=175+i*67+25*cos(i+a),k=i*2.7
   c.save();c.translate(x,0);c.rotate(.0006*(470-x)+.05*sin(a+k))
   const g=c.createLinearGradient(0,0,0,455)
   g.addColorStop(0,'#fffecc29');g.addColorStop(1,'#ffffdf00')
   c.fillStyle=g;c.globalAlpha=.6+.35*sin(a*2+k)
   c.beginPath();c.moveTo(0,0);c.lineTo(11,0);c.lineTo(99,455);c.lineTo(-72,455);c.fill();c.restore()
  }
  c.restore()
  for(let i=0;i<46;i++){
   let k=r()*tau,z=r(),p=(r()+t*(z>.75?2:1))%1
   let x=[90,263,708,885][i%4]+r()*97-48+16*sin(a*3+k)+22*sin(a+k),y=529-p*566,R=(2.6+z**3*16)*(.78+.36*p)
   c.globalAlpha=Math.min(1,p*8,(1-p)*9)
   let g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,'#5dcdff0a');g.addColorStop(.74,'#54eefe36');g.addColorStop(1,'#d7faff9a')
   dot(x,y,R,g);c.strokeStyle='#ddfbffb0';c.lineWidth=1.2;c.stroke()
   c.beginPath();c.arc(x,y,R*.73,3.55,4.52);c.lineWidth=R*.14;c.strokeStyle='#ffffff';c.stroke()
   dot(x+R*.42,y+R*.45,R*.1,'#bfffff')
  }
 }
 if(scene===6){
  c.save();c.globalCompositeOperation='screen';c.globalAlpha=.5+.19*cos(a*2);glow(265,119,190,'#ffdb79a1');c.restore()
  for(let i=0;i<32;i++){
   const k=r()*tau,z=.4+r()*.72,p=(t+r())%1
   let x=p*1100-50,y=405-r()*230+38*sin(a*2+k)-185*p+14*sin(a*4+k)
   c.save();c.translate(x,y);c.scale(z,z);c.rotate(.57+.6*sin(a*2+k));c.globalAlpha=.55+.4*z
   line(0,0,0,22,'#74562d',1.2);line(0,19,0,25,'#83522b',3)
   for(let j=-10;j<=10;j++){let v=j*.144;line(0,0,sin(v)*17,-cos(v)*14,'#74583444',1.8);line(0,0,sin(v)*17,-cos(v)*14,'#fffef1',1.2);dot(sin(v)*17,-cos(v)*14,1.3,'#fffff8')}
   c.restore()
  }
 }
 c.restore()
}
