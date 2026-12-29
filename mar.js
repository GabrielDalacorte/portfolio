// Fundo: curvas de nível em WebGL. O cursor levanta o relevo e aquece as linhas.
window.MAR=(()=>{const c=document.getElementById('mar'),g=c.getContext('webgl2',{antialias:false});if(!g)return{pinta(){}};
const S=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);g.attachShader(p,o)},p=g.createProgram();
S(g.VERTEX_SHADER,`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`);
S(g.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform vec2 r,m;uniform float t,y,f;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),k=fract(p);k=k*k*k*(k*(k*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+1.),k.x),k.y);}
void main(){vec2 q=gl_FragCoord.xy/r.y,u=q;u.y-=y;float v=n(u*1.5+t*.018)+.42*n(u*3.4-t*.024+7.)+.14*n(u*7.+3.);
float d=length(q-m),b=exp(-d*d*9.)*f;v+=b*.3;float w=v*15.,e=fwidth(w),l=1.-smoothstep(0.,1.15*e+.01,abs(fract(w-.5)-.5));float z=1.-smoothstep(0.,1.8*e+.01,abs(fract(w/5.-.5)-.5)*5.);
vec3 k=mix(vec3(.13,.2,.5),vec3(1.,.5,.4),clamp(b*1.25,0.,1.));vec3 x=vec3(.004,.016,.102)+vec3(.006,.022,.07)*n(u*.9+20.);x+=k*max(l*.42,z*.62)*(.25+.5*n(u*.8+4.))+vec3(.1,.035,.05)*b;o=vec4(x,1.);}`);
g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');const L=g.getAttribLocation(p,'a');g.enableVertexAttribArray(L);g.vertexAttribPointer(L,2,g.FLOAT,false,0,0);
const U=k=>g.getUniformLocation(p,k),u={r:U('r'),m:U('m'),t:U('t'),y:U('y'),f:U('f')};let k=1;
const mede=()=>{k=Math.min(1.5,devicePixelRatio||1);c.width=innerWidth*k;c.height=innerHeight*k;g.viewport(0,0,c.width,c.height)};addEventListener('resize',mede);mede();
return{pinta(t,x,y,f){const H=innerHeight;g.uniform2f(u.r,c.width,c.height);g.uniform2f(u.m,x/H,1-y/H);g.uniform1f(u.t,t);g.uniform1f(u.y,scrollY/H*.35);g.uniform1f(u.f,f);g.drawArrays(g.TRIANGLES,0,3)}}})();
