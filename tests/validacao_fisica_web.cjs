const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const html=fs.readFileSync(require('path').join(__dirname,'..','Hodografa_Web_Publicacao','index.html'),'utf8');
const names=['calc','polarAt','keplerTheta','thetaLimit'];
const code=names.map(n=>html.split('\n').find(l=>l.startsWith('function '+n+'('))).join('\n');
const c=vm.createContext({Math,Number,console});
vm.runInContext('const TWO=2*Math.PI; let S={}, P;\n'+code,c);
const run=(s)=>vm.runInContext(s,c);
let n=0, maxH=0,maxE=0,maxCircle=0,maxKepler=0,m=0;
for(let rh of [.3,.5,1,2,2.5]) for(let e of [0,.1,.6,.95,.99,1,1.01,1.45,1.8]) {
 c.params={mode:'ecc',rh,e};run('S=params;P=calc()');
 const lim=run('thetaLimit()'),p=1/rh**2, eps=.5*rh**2*(e**2-1);
 for(let i=0;i<=300;i++){
 c.theta=-lim+2*lim*i/300; const {x,y,vx,vy}=run('polarAt(theta)');
 const r=Math.hypot(x,y),h=x*vy-y*vx,en=.5*(vx*vx+vy*vy)-1/r,cr=vx*vx+(vy-rh*e)**2;
 assert.ok(r>0 && Number.isFinite(r) && 1+e*Math.cos(c.theta)>0);
 maxH=Math.max(maxH,Math.abs(h-1/rh));maxE=Math.max(maxE,Math.abs(en-eps));maxCircle=Math.max(maxCircle,Math.abs(cr-rh**2));n++;
 }
 if(e<1) for(let i=0;i<=100;i++){
  c.f=i/100;c.e=e;const theta=run('keplerTheta(f,e)');
  let E=Math.atan2(Math.sqrt(1-e*e)*Math.sin(theta),e+Math.cos(theta));
  if(E<0)E+=2*Math.PI;
  const residual=Math.abs(E-e*Math.sin(E)-2*Math.PI*i/100);
  maxKepler=Math.max(maxKepler,Math.min(residual,Math.abs(residual-2*Math.PI)));m++;
 }
}
assert.ok(Math.max(maxH,maxE,maxCircle,maxKepler)<1e-9);
c.params={mode:'speed',v1:0,v2:0};assert.equal(run('S=params;calc().valid'),false);
c.params={mode:'speed',v1:.4,v2:1.6};let p=run('S=params;calc()');assert.equal(p.rh,1);assert.ok(Math.abs(p.e-.6)<1e-12);
console.log(JSON.stringify({configurations:45,points:n,timeSamples:m,maxH,maxE,maxCircle,maxKepler,zeroInvalid:true,swappedSpeeds:true},null,2))
