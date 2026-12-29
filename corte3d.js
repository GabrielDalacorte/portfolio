// O D cortado em camadas, em tempo real. abre: 0 inteiro, 1 camadas separadas.
window.D3=(c,op={})=>{let R;try{R=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true})}catch(e){return null}
const V=THREE.Vector3,li=h=>new THREE.Color(h).convertSRGBToLinear();R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(24,1,.1,100),G=new THREE.Group();S.add(G);
const E=new THREE.Scene(),pn=(h,f,x,y,z,w,a)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,a),new THREE.MeshBasicMaterial({color:li(h).multiplyScalar(f),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
E.background=li('#0a1440');pn('#ffffff',7,-3,9,2,7,1.4);pn('#6fb8ff',6,-9,1,3,2,9);pn('#8f7bff',5,9,3,1,2,9);pn('#ff8a6a',5,4,-8,4,8,2);pn('#3a6bff',3,0,2,10,9,1);
S.environment=new THREE.PMREMGenerator(R).fromScene(E,.02).texture;
const sol=new THREE.DirectionalLight('#dfe8ff',1.35);sol.position.set(-4,7,8);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:24});sol.shadow.bias=-.0006;sol.shadow.normalBias=.03;S.add(sol);const brasa=new THREE.PointLight('#ff4a2a',1.7,3.4,1.4);brasa.position.set(-.1,0,-.1);G.add(brasa);
const co=Math.cos(CORTE.a),si=Math.sin(CORTE.a),N=[-si,co],F=1.15,B=.075,cor=[li('#2f7df0'),li('#2461ea'),li('#1c49d6'),li('#1a38b4'),li('#1c2c96')],q1=li('#ff4a48'),q2=li('#ffa25e');
const mat=()=>{const m=new THREE.MeshPhysicalMaterial({vertexColors:true,metalness:.35,roughness:.34,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:.62});
// ranhuras paralelas ao corte, por baixo do verniz; face cortada acende
m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying vec3 vN2;').replace('#include <begin_vertex>',`#include <begin_vertex>\nvO=position;vN2=normalize(normalMatrix*vec3(${N[0].toFixed(5)},${N[1].toFixed(5)},0.));`);
s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying vec3 vN2;').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
float co=step(vColor.b,vColor.r),gv=dot(vO.xy,vec2(${N[0].toFixed(5)},${N[1].toFixed(5)}))*46.;float gf=1.-smoothstep(.5,2.2,fwidth(gv));float sulco=smoothstep(.86,1.,cos(gv))*gf*(1.-co);normal=normalize(normal+vN2*sulco*sign(sin(gv))*.35);float dg=clamp((vO.x*.62-vO.y)*.17+.46,0.,1.);vec3 gd=mix(mix(vec3(.02,.42,.62),vec3(.02,.1,.72),smoothstep(0.,.5,dg)),vec3(.1,.02,.42),smoothstep(.5,1.,dg));diffuseColor.rgb=mix(gd*(1.-.55*sulco),diffuseColor.rgb*.34,co);`)
.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);totalEmissiveRadiance+=mix(vec3(.06,.3,.62)*fr,vColor*1.05,co);`)};return m};
function geo(p,k){const h=new THREE.ExtrudeGeometry(new THREE.Shape(p.map(a=>new THREE.Vector2(...a))),{depth:F-2*B,bevelEnabled:true,bevelSize:B,bevelOffset:-B,bevelThickness:B,bevelSegments:7,steps:1});h.translate(0,0,B-F/2);
 const P=h.attributes.position,n=P.count,fn=[],mp=new Map,a=new V,b=new V,d=new V,K=i=>`${Math.round(P.getX(i)*2e3)},${Math.round(P.getY(i)*2e3)},${Math.round(P.getZ(i)*2e3)}`;
 for(let i=0;i<n;i+=3){a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,i+1);d.fromBufferAttribute(P,i+2);const w=b.clone().sub(a).cross(d.clone().sub(a));fn.push(w);for(let j=0;j<3;j++){const q=K(i+j);(mp.get(q)||mp.set(q,[]).get(q)).push(w)}}
 const no=new Float32Array(n*3),cl=new Float32Array(n*3),t=new V,u=new THREE.Color;for(let i=0;i<n;i++){const f=fn[i/3|0],fu=f.clone().normalize();t.set(0,0,0);for(const w of mp.get(K(i)))if(w.clone().normalize().dot(fu)>.72)t.add(w);t.normalize();t.toArray(no,i*3);
 const v=P.getX(i)*N[0]+P.getY(i)*N[1],e=Math.abs(fu.x*N[0]+fu.y*N[1]),L=[1.45,.5,-.5,-1.45].some(z=>Math.abs(v-z)<.1),z=THREE.MathUtils.clamp((P.getZ(i)+F/2)/F,0,1);if(e>.8&&L)u.copy(q1).lerp(q2,z*.85);else u.copy(cor[k]);u.toArray(cl,i*3)}
 h.setAttribute('normal',new THREE.BufferAttribute(no,3));h.setAttribute('color',new THREE.BufferAttribute(cl,3));return h}
const cam=[0,1,2,3,4].map(k=>{const g=new THREE.Group();g.userData.k=k;G.add(g);return{g,k,d:0,x:0}});
CORTE.p.forEach(o=>{const m=new THREE.Mesh(geo(o.p,o.c),mat());m.castShadow=m.receiveShadow=true;m.userData.k=o.c;cam[o.c].g.add(m)});
const ray=new THREE.Raycaster,mo=new THREE.Vector2(9,9);let W=0,H=0,hv=-1;const base=[.08,.34,.0,.38,.12];
const mede=()=>{W=c.clientWidth;H=c.clientHeight;if(!W)return;R.setPixelRatio(Math.min(2,Math.max(1.75,devicePixelRatio||1)));R.setSize(W,H,false);C.aspect=W/H;C.updateProjectionMatrix()};
return{mede,get toque(){return hv},foco:-1,ponteiro(x,y){const b=c.getBoundingClientRect();mo.set((x-b.left)/W*2-1,1-(y-b.top)/H*2)},
 // devolve a posição na tela da ponta direita de cada camada
 pinta({abre=0,mx=0,my=0,t=0,esc=1,ox=0,oy=0,entra=1}){if(!W)mede();if(!W)return[];C.position.set(0,0,17/esc/Math.min(1,C.aspect*1.15));C.setViewOffset(W,H,-W*ox,-H*oy,W,H);
 G.rotation.set(.1+my*.3+abre*.3,-.42+mx*.55+abre*-.12+Math.sin(t*.4)*.04,0);G.updateMatrixWorld(true);C.updateMatrixWorld();ray.setFromCamera(mo,C);const h=ray.intersectObjects(G.children,true)[0];hv=h?h.object.userData.k:-1;
 const at=this.foco>=0?this.foco:hv;return cam.map(o=>{o.d+=((o.k===at?1:0)-o.d)*.11;const e=1-Math.pow(1-Math.min(1,Math.max(0,entra*1.5-o.k*.12)),4),s=(base[o.k]-.15)*(1-abre)+o.d*(abre>.5?.35:.5)+(1-e)*(o.k%2?7:-7),z=(2-o.k)*abre*.78;o.g.position.set(co*s+N[0]*z,si*s+N[1]*z,0);
 const p=new V([.6,1.9,1.9,1.2,0][o.k],0,F/2);const v=[1.95,.95,0,-.95,-1.95][o.k];p.y=(v+p.x*si)/co;o.g.updateMatrixWorld(true);p.applyMatrix4(o.g.matrixWorld).project(C);return[(p.x+1)*W/2,(1-p.y)*H/2]})
 ;},fim(){R.render(S,C)}}};
