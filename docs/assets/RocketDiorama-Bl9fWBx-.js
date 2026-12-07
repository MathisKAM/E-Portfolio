import{b as r,j as e}from"./main-W5JOCYhW.js";import{u as k,M as G,P as U,S as b,C as F,b as V,D as I,B as _,F as P,T,a as C,d as z,g as A,e as f}from"./Narrative-DK8j8B_m.js";import{D as L}from"./useDioramaScene-BJ9D_xoz.js";const D=""+new URL("hobby-rocket.web-DbQi2klh.glb",import.meta.url).href,B=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,E=`
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  if (r > 1.0) discard;
  float soft = pow(1.0 - r * r, 2.5);
  gl_FragColor = vec4(uColor, soft * uOpacity);
}`,N=`
varying vec2 vUv;
varying vec3 vNormalV;
varying vec3 vViewPos;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = -mv.xyz;
  vNormalV = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}`,Y=`
uniform float uPower;
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormalV;
varying vec3 vViewPos;
void main() {
  vec3 V = normalize(vViewPos);
  float edge = pow(abs(dot(normalize(vNormalV), V)), 1.45);
  float flicker = 0.88 + 0.12 * sin(uTime * 42.0 + vUv.y * 18.0);
  float core = smoothstep(0.0, 0.22, vUv.y) * pow(1.0 - vUv.y, 0.42);
  vec3 hot = mix(vec3(0.94, 0.38, 0.12), vec3(1.0, 0.88, 0.62), pow(vUv.y, 1.3));
  float a = edge * core * uPower * flicker;
  gl_FragColor = vec4(hot * (1.8 * flicker), clamp(a, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,O=`
uniform float uTime;
uniform float uIgnite;
attribute float aSeed;
varying float vFade;
void main() {
  vec3 p = position;
  float cycle = fract(uTime * (0.42 + aSeed * 0.35) + aSeed * 4.0);
  float spread = (0.12 + cycle * 1.35) * uIgnite;
  float angle = aSeed * 6.28318;
  p.x += cos(angle) * spread;
  p.z += sin(angle) * spread;
  p.y += cycle * 0.36 * uIgnite;
  vFade = sin(cycle * 3.14159) * uIgnite;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (9.0 + cycle * 24.0) * (6.2 / max(1.0, -mv.z));
}`,W=`
varying float vFade;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float soft = exp(-d * d * 12.0);
  vec3 col = mix(vec3(0.62, 0.56, 0.68), vec3(0.95, 0.72, 0.48), soft * 0.5);
  gl_FragColor = vec4(col, soft * vFade * 0.34);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function H(){const s=k(D),a=r.useMemo(()=>{const o=s.scene.clone(!0);return o.traverse(t=>{if(t instanceof G&&(t.castShadow=!0,t.receiveShadow=!0,t.material)){const n=t.material.clone();n.color.multiplyScalar(.92),n.metalness=Math.max(n.metalness,.25),n.roughness=Math.min(n.roughness,.42),n.envMapIntensity=1.25,t.material=n}}),o},[s]),g=r.useMemo(()=>new U(1,1),[]),x=r.useMemo(()=>new b({vertexShader:B,fragmentShader:E,uniforms:{uColor:{value:new F("#241d2c")},uOpacity:{value:.24}},transparent:!0,depthWrite:!1}),[]),y=r.useMemo(()=>new V(.22,1.28,28,1,!0),[]),i=r.useMemo(()=>new b({vertexShader:N,fragmentShader:Y,uniforms:{uPower:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,side:I}),[]),l=r.useMemo(()=>{const o=new _,t=44,n=new Float32Array(t*3),p=new Float32Array(t);for(let c=0;c<t;c++)n[c*3]=0,n[c*3+1]=-.84,n[c*3+2]=0,p[c]=(c+.5)/t;return o.setAttribute("position",new P(n,3)),o.setAttribute("aSeed",new P(p,1)),o},[]),m=r.useMemo(()=>({uTime:{value:0},uIgnite:{value:0}}),[]),u=r.useMemo(()=>new T(.24,.005,10,48),[]),h=r.useMemo(()=>[0,1,2].map(()=>new C({color:"#654877",transparent:!0,opacity:0,roughness:.4})),[]);r.useEffect(()=>()=>{g.dispose(),x.dispose(),y.dispose(),i.dispose(),l.dispose(),u.dispose(),h.forEach(o=>o.dispose())},[g,x,y,i,l,u,h]);const j=r.useRef(null),w=r.useRef(null),S=r.useRef(null),M=r.useRef(null),v=r.useRef(null),d=r.useRef([]);return e.jsxs(L,{id:"astre-rocket",fov:34,clearAlpha:0,envIntensity:.9,children:[e.jsx("hemisphereLight",{args:["#faf6ff","#d5cdc2",.98]}),e.jsx("directionalLight",{position:[4.5,6.8,4.8],color:"#fff1dc",intensity:2.35}),e.jsx("directionalLight",{position:[-4.2,2.8,-3.5],color:"#92aef8",intensity:1.1}),e.jsxs("group",{ref:j,children:[e.jsxs("group",{position:[0,-.92,0],children:[e.jsx("mesh",{geometry:g,material:x,rotation:[-Math.PI/2,0,0],position:[0,.002,0],scale:[3.8,2.5,1]}),e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[0,.005,0],children:[e.jsx("ringGeometry",{args:[1.28,1.3,64]}),e.jsx("meshBasicMaterial",{color:"#654877",transparent:!0,opacity:.18})]}),e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[0,.005,0],children:[e.jsx("ringGeometry",{args:[1.82,1.835,64]}),e.jsx("meshBasicMaterial",{color:"#654877",transparent:!0,opacity:.1})]}),e.jsxs("mesh",{position:[0,.03,0],children:[e.jsx("boxGeometry",{args:[1.15,.05,1.15]}),e.jsx("meshStandardMaterial",{color:"#2a2833",roughness:.65,metalness:.28})]}),e.jsxs("group",{position:[-.44,.05,-.1],children:[[-.085,.085].map(o=>[-.085,.085].map(t=>e.jsxs("mesh",{position:[o,1.1,t],children:[e.jsx("cylinderGeometry",{args:[.013,.013,2.2,8]}),e.jsx("meshStandardMaterial",{color:"#55586b",metalness:.82,roughness:.28})]},`${o}_${t}`))),[.35,.8,1.25,1.7,2.15].map((o,t)=>e.jsxs("mesh",{position:[0,o,0],children:[e.jsx("boxGeometry",{args:[.2,.018,.2]}),e.jsx("meshStandardMaterial",{color:"#62667a",metalness:.76,roughness:.32})]},t)),e.jsx("group",{ref:S,position:[.09,1.5,.1],children:e.jsxs("mesh",{position:[.17,0,0],children:[e.jsx("boxGeometry",{args:[.34,.022,.035]}),e.jsx("meshStandardMaterial",{color:"#c96f3b",metalness:.68,roughness:.32})]})}),e.jsx("group",{ref:M,position:[.09,.94,.1],children:e.jsxs("mesh",{position:[.17,0,0],children:[e.jsx("boxGeometry",{args:[.34,.022,.035]}),e.jsx("meshStandardMaterial",{color:"#c96f3b",metalness:.68,roughness:.32})]})})]}),e.jsxs("group",{position:[1.05,.03,.38],rotation:[0,-.55,0],children:[e.jsxs("mesh",{position:[0,.13,0],children:[e.jsx("cylinderGeometry",{args:[.024,.038,.26,10]}),e.jsx("meshStandardMaterial",{color:"#4c4f61",metalness:.75,roughness:.32})]}),e.jsxs("mesh",{position:[0,.28,0],rotation:[-.68,0,0],children:[e.jsx("cylinderGeometry",{args:[.19,.035,.09,20]}),e.jsx("meshStandardMaterial",{color:"#c8ccd9",metalness:.62,roughness:.28})]})]})]}),e.jsx("points",{geometry:l,children:e.jsx("shaderMaterial",{vertexShader:O,fragmentShader:W,uniforms:m,transparent:!0,depthWrite:!1})}),e.jsxs("group",{ref:w,position:[0,.14,0],children:[e.jsx("group",{scale:1.12,children:e.jsx("primitive",{object:a})}),e.jsx("mesh",{geometry:y,material:i,position:[0,-1.7,0],rotation:[Math.PI,0,0]}),e.jsx("pointLight",{ref:v,position:[0,-1.2,.15],color:"#ff8c3a",distance:5.2,decay:1.6,intensity:0}),e.jsx("group",{position:[0,.58,0],rotation:[1.15,-.45,0],children:[0,1,2].map(o=>e.jsx("mesh",{ref:t=>{d.current[o]=t},geometry:u,material:h[o]},o))})]})]}),e.jsx($,{worldRef:j,rocketRig:w,arm1Ref:S,arm2Ref:M,flameLightRef:v,plumeMat:i,smokeUniforms:m,teleRingsRef:d,teleMats:h})]})}function $(s){const a=r.useRef({p:0,px:0,py:0,yaw:0,pitch:0});return z(({camera:g,clock:x},y)=>{const i=A("astre-rocket");if(!i.visible)return;const l=Math.min(y,.08),m=x.elapsedTime;a.current.p=f.damp(a.current.p,i.progress,6.5,l),a.current.px=f.damp(a.current.px,i.pointerX,4.5,l),a.current.py=f.damp(a.current.py,i.pointerY,4.5,l),a.current.yaw=f.damp(a.current.yaw,i.dragYaw,7,l),a.current.pitch=f.damp(a.current.pitch,i.dragPitch,7,l);const u=a.current.p,{px:h,py:j,yaw:w,pitch:S}=a.current,M=f.smootherstep(u,.1,.32),v=f.smootherstep(u,.22,.4),d=Math.pow(f.smootherstep(u,.32,.98),1.4);s.arm1Ref.current.rotation.z=M*.8,s.arm2Ref.current.rotation.z=M*.74;const o=.14+d*3.05;s.rocketRig.current.position.set(0,o,0),s.rocketRig.current.rotation.y=m*.35*d,s.plumeMat.uniforms.uPower.value=v,s.plumeMat.uniforms.uTime.value=m,s.flameLightRef.current.intensity=v*(3.6+.6*Math.sin(m*35)),s.smokeUniforms.uTime.value=m,s.smokeUniforms.uIgnite.value=v*(1-d*.5);const t=.4+.6*v;for(let p=0;p<3;p++){const c=s.teleRingsRef.current[p];if(!c)continue;const R=(m*.55+p/3)%1;c.position.set(0,0,R*1.45),c.scale.setScalar(.55+R*2.2),s.teleMats[p].opacity=Math.sin(R*Math.PI)*.38*t}s.worldRef.current.rotation.set(.04+S*.32-j*.05,-.36+u*.35+w+h*.14,0);const n=.62+d*2.35+j*.15;g.position.set(.15+h*.2,n,5.15),g.lookAt(0,.24+d*2.65,0)}),null}export{H as RocketDiorama};
