/**
 * render/sky-and-lighting
 * Sun, sky and shadow lighting.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { Ni } from "../data/campus-layout.js";
import { sharedUniforms } from "./shader-patches.js";
import {
  Jt,
  Mm,
  Rh,
  Xf,
  addBox,
  addMesh,
  campusScene,
  createGroup,
  createMaterial,
  qt,
  vec3,
} from "./scene-helpers.js";
import { Ds, Fo, oo, pn } from "../world/decor-and-characters.js";
import { Jh, ek } from "../world/happiness-center.js";
import { Th, ck } from "../vehicles/rides.js";
import { V5 } from "./weather.js";
export function R5(o, e) {
  let t = new THREE.DirectionalLight(16772056, 2.12),
    i = new THREE.HemisphereLight(14807807, 16770767, 1.76);
  (campusScene.add(t, t.target, i), (t.castShadow = !0));
  let n = t.shadow,
    s = innerWidth < 700 ? 1536 : 3072;
  (Object.assign(n.camera, {
    left: -54,
    right: 54,
    top: 54,
    bottom: -54,
    near: 0.5,
    far: 218,
  }),
    n.camera.updateProjectionMatrix(),
    n.mapSize.set(s, s),
    (n.normalBias = 0.026),
    (n.bias = -22e-5),
    (n.radius = 2),
    (o.shadowMap.enabled = !0),
    (o.shadowMap.type = THREE.PCFSoftShadowMap),
    (o.shadowMap.autoUpdate = !1),
    (o.shadowMap.needsUpdate = !0));
  let r = (y) => new THREE.Color(y),
    a = {
      grey: sharedUniforms.grey,
      wind: sharedUniforms.wind,
      time: sharedUniforms.t,
      sky: {
        value: r(2394073),
      },
      horizon: {
        value: r(16774870),
      },
      cloud: {
        value: r(16777215),
      },
      density: {
        value: 0.5,
      },
      night: {
        value: 0,
      },
      storm: sharedUniforms.rain,
      flash: {
        value: 0,
      },
      dir: {
        value: vec3(0, 0, 0),
      },
    },
    m = addMesh(
      campusScene,
      new THREE.SphereGeometry(530, 32, 18),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: !1,
        uniforms: a,
        vertexShader: `varying vec3 v;
 void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec3 v;uniform vec3 sky,horizon,cloud,dir;uniform float time,density,night,grey,wind,storm,flash;
 float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
 float fb(vec2 uv){
  float total=0.;float w=.54;
  for(int k=0;k<6;k++){total+=w*n(uv);uv=mat2(1.62,1.29,-1.29,1.62)*uv+17.2;w*=.49;}
  return total;
 }
 void main(){
  vec3 r=normalize(v);float y=max(.0,r.y);float a=max(0.,dot(r,dir));
  vec2 uv=r.xz/(y+.10)*1.5+vec2(time*(.003+wind*.009),time*.002);
  vec2 flow=vec2(fb(.78*uv),fb(uv*.66+11.45));
  float f=fb(uv+.77*flow)+.12*fb(uv*3.9+flow-time*.004);
  float c=smoothstep(.84-density,1.01-density,f)*smoothstep(.011,.22,y);
  vec3 col=mix(horizon,sky,pow(clamp(y*1.89,0.,1.),.69));
  float rim=1.-smoothstep(.69-density,1.23-density,f);
  vec3 cloudLight=cloud*(.6+.68*rim+.34*flow.y+.22*pow(a,8.));
  col=mix(col,cloudLight,c*(.83+.16*grey));
  col+=cloud*(.14*pow(a,9.)+.47*pow(a,155.)+3.4*smoothstep(.99974,.99991,a))*(1.-grey*.92)*(1.-c*.76);
  if(storm>.5){
   // A low, unbroken deck: dark bellies rolling over a paler horizon.
   float roll=fb(uv*.42+flow*.5-time*.006),belly=smoothstep(.28,.82,roll*.75+f*.3);
   vec3 deck=mix(horizon*.4,horizon*.88,belly);
   col=mix(horizon,deck,smoothstep(.015,.4,y));
   col+=flash*horizon*(.35+1.5*belly*belly);
  }
  float star=step(.9988,hash(floor(r.xz/(y+.09)*355.)))*night*smoothstep(.04,.44,y);
  gl_FragColor=vec4(col+star*(1.-c)*.65,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
      }),
    );
  ((m.frustumCulled = !1),
    (m.castShadow = !1),
    (m.renderOrder = -100),
    (campusScene.fog = new THREE.FogExp2(14610943, 0.0048)));
  let u = new THREE.HemisphereLight(12439039, 10662586, 0);
  campusScene.add(u);
  let c = o.software ? null : V5(o, e),
    l = new THREE.SpotLight(16772016, 132, 24, 0.67, 0.65, 1.45);
  campusScene.add(l, l.target);
  let f = [
      [-5, 4, -45],
      [5, 4, -45],
      [-7, 4.31, 101.6],
      [-74, 6, 136],
      [79, 3.78, 96.2],
      [-43.8, 2.68, 147.7],
    ].map((y) => {
      let w = new THREE.PointLight(16762759, 0, 19, 1.65);
      return (w.position.set(...y), campusScene.add(w), w);
    }),
    h = new THREE.PointLight(16773076, 48, 22, 1.6);
  (h.position.set(-7, 4.2 + Ni, 133), campusScene.add(h));
  let x = [];
  for (let y = 0; y < 10; y++) {
    let w = createGroup(campusScene),
      j = [];
    for (let S of [-1, 1]) {
      let Y = createGroup(w),
        N = addBox(Y, 3753560, 0.33 * S, 0, 0, 0.75, 0.047, 0.18);
      ((N.rotation.y = S * 0.26), (N.castShadow = !1), j.push(Y));
    }
    x.push({
      p: w,
      w: j,
    });
  }
  let M = createGroup(campusScene, -107 + 2880 / 189, 0.077, 10, -Math.atan(40 / 189));
  addBox(
    M,
    createMaterial(7169616, {
      roughness: 0.17,
    }),
    -3.04,
    0,
    0,
    0.97,
    0.013,
    112,
  ).castShadow = !1;
  let k = Array.from(
      {
        length: 44,
      },
      (y, w) => {
        let j = addBox(
          M,
          11776932,
          -3.04 + 0.37 * Math.sin(w * 4.6),
          0.014,
          0,
          0.023,
          0.005,
          0.25 + 0.19 * Math.sin(w),
        );
        return ((j.castShadow = !1), j);
      },
    ),
    d = new THREE.BufferGeometry();
  {
    let N = (B) => -98 + (74 - B) * 0.212 + 0.85,
      T = [],
      Q = [];
    for (let B = 0; B <= 26; B++) {
      let ee = -38.85 + (110.35 * B) / 26,
        D = N(ee);
      for (let xe = 0; xe <= 30; xe++) T.push(D + ((23.3 - D) * xe) / 30, 0.2, ee);
    }
    for (let B = 0; B < 26; B++)
      for (let ee = 0; ee < 30; ee++) {
        let D = B * 31 + ee;
        Q.push(D, D + 31, D + 1, D + 1, D + 31, D + 31 + 1);
      }
    (d.setAttribute("position", new THREE.Float32BufferAttribute(T, 3)),
      d.setIndex(Q),
      d.computeBoundingSphere());
  }
  let K = new THREE.Mesh(
    d,
    new THREE.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      side: THREE.DoubleSide,
      uniforms: {
        time: sharedUniforms.t,
        night: sharedUniforms.night,
        dusk: sharedUniforms.dusk,
        uLight: sharedUniforms.light,
        mirrorSurface: sharedUniforms.mirror,
        reflectMatrix: sharedUniforms.reflectMatrix,
        hasReflection: sharedUniforms.hasReflection,
        wake: {
          value: Th,
        },
        rider: {
          value: ck,
        },
      },
      vertexShader: `uniform float time;varying vec3 vW;varying vec2 vL;
   void main(){
    float swell=sin(position.x*.085+time*.42)+sin(position.z*.055-time*.26)+.45*sin((position.x+position.z)*.04+time*.18);
    vec3 p=position;p.y+=.007*swell;vL=position.xz;
    vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
   }`,
      fragmentShader: `uniform float time,night,dusk,hasReflection;uniform vec3 uLight;uniform sampler2D mirrorSurface;uniform mat4 reflectMatrix;uniform vec4 wake[12],rider;
   varying vec3 vW;varying vec2 vL;
   float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);}
   float swell(vec2 p){return .62*sin(dot(p,vec2(.045,.018))+time*.33)+.38*sin(dot(p,vec2(-.03,.05))-time*.24)+.22*sin(dot(p,vec2(.09,-.04))+time*.51);}
   // Slope of the expanding ring left by one raindrop per cell and beat.
   vec2 rings(vec2 p,float tm){
    vec2 cell=floor(p);float s=hash(cell),beat=tm+s*9.,n=floor(beat),age=fract(beat);
    vec2 q=fract(p)-.3-.4*vec2(hash(cell+n*1.7),hash(cell.yx+n*2.3+5.));
    float d=length(q),front=d-age*.3;
    return q/(d+.02)*sin(front*62.)*exp(-front*front*420.)*(1.-age)*(1.-age);
   }
   void main(){
    float lx=vL.x,lz=vL.y,west=-98.+(74.-lz)*.212+.85;
    float shore=min(min(lx-west,23.3-lx),min(lz+38.85,71.5-lz));
    float heart=length((vL-vec2(-36.,16.))/vec2(58.,46.));
    float depth=smoothstep(1.02,.18,heart);
    float silt=noise(vL*.045)+.45*noise(vL*.11+3.);
    float e=.9,h=swell(vL);
    vec2 slope=(vec2(swell(vL+vec2(e,0.))-h,swell(vL+vec2(0.,e))-h)/e)*.55;
    float away=distance(cameraPosition,vW),near=1.-smoothstep(6.,24.,away);
    vec2 pelt=rings(vL*1.7,time*1.5)+rings(vL*2.6+7.3,time*1.8)+.8*rings(vL*4.1+2.1,time*2.1);
    // Beyond the reach of single rings the rain reads as a fine, shivering stipple.
    vec2 stipple=vec2(noise(vL*7.+time*vec2(3.1,-2.3)),noise(vL*7.+31.-time*vec2(2.6,3.3)))-.5;
    slope+=pelt*.8*near+stipple*(.05+.05*(1.-near));
    for(int i=0;i<12;i++){
     vec2 to=vL-wake[i].xy;float age=time-wake[i].z;
     if(age<0.||age>4.5)continue;
     float d=length(to),front=d-.15-age*.95;
     slope+=to/(d+.05)*sin(front*9.)*exp(-front*front*5.-age*1.05)*wake[i].w*.9;
    }
    vec3 N=normalize(vec3(slope.x,1.,-slope.y));
    vec3 eye=normalize(cameraPosition-vW);
    float fres=pow(1.-clamp(dot(N,eye),0.,1.),3.2);
    vec3 shoal=vec3(.27,.235,.135),canal=vec3(.205,.18,.112),basin=vec3(.135,.122,.082);
    vec3 body=mix(shoal,mix(canal,basin,smoothstep(.2,.72,depth)),smoothstep(.05,.55,depth));
    body=mix(body,body*vec3(1.12,.98,.78),silt*.22);
    body*=.92+.08*h+clamp(dot(slope,vec2(.5,.8))*.9,-.2,.34);
    // The water's own colour is unlit, so at night it must fall with the light or it glows.
    body*=mix(vec3(1.),vec3(.12,.15,.21),night);
    body=mix(body,body*vec3(1.12,.7,.42),dusk*.4);
    vec4 rc=reflectMatrix*vec4(vW+vec3(slope.x,0.,-slope.y)*.9,1.);
    vec2 ruv=rc.xy/max(.01,rc.w)*.5+.5;
    float rim=smoothstep(0.,.08,min(min(ruv.x,ruv.y),min(1.-ruv.x,1.-ruv.y)));
    vec3 sky=uLight*.82;
    vec3 refl=mix(sky,texture2D(mirrorSurface,clamp(ruv,.004,.996)).rgb,rim*hasReflection);
    body=mix(body,refl,clamp(.07+fres*(.62+.2*depth),0.,.86));
    float glint=pow(clamp(dot(N,normalize(eye+vec3(-.08,.92,.12))),0.,1.),80.);
    body+=vec3(.78,.84,.8)*glint*fres*.22;
    // Broken foam and a soft contact shadow where the wheels or legs enter the water.
    vec2 rel=vL-rider.xy;float along=abs(rel.x*sin(rider.z)+rel.y*cos(rider.z)),across=rel.x*cos(rider.z)-rel.y*sin(rider.z);
    float hull=length(vec2(across,max(0.,along-rider.w)));
    float foam=(1.-smoothstep(.07,.3,hull))*smoothstep(.35,.75,noise(vL*13.-time*1.4)+.25*noise(vL*31.));
    body*=1.-.35*(1.-smoothstep(.1,.75,hull));
    body=mix(body,uLight*.95,foam*.62);
    float alpha=smoothstep(0.,.35,shore)*mix(.8,.96,smoothstep(0.,.4,depth));
    gl_FragColor=vec4(body,alpha);
    #include <colorspace_fragment>
   }`,
    }),
  );
  ((K.userData.weather = !0),
    (K.visible = !1),
    (K.castShadow = K.receiveShadow = !1),
    (K.renderOrder = 3),
    (K.frustumCulled = !1),
    campusScene.add(K));
  let I = !1,
    Z = !1,
    V = vec3(),
    p = vec3(999, 999, 999),
    v = 0;
  function _(y, w) {
    ((I = y === 2), (Z = w === 2));
    let j = y === 1,
      S = w > 0;
    ((sharedUniforms.night.value = +I),
      (sharedUniforms.grey.value = +S),
      (sharedUniforms.dusk.value = +j),
      (sharedUniforms.rain.value = +Z),
      (sharedUniforms.flood.value = +(Z && !o.software)),
      (sharedUniforms.wind.value = [0.3, 0.59, 1.24, 0.12][w]));
    let [Y, N, T, Q, G, B, ee, D] = I
      ? [330522, 2502730, 3554642, 9348047, 7301760, 0.58, 0.55, 11847406]
      : j
        ? [6062760, 16235914, 16762771, 13026002, 14723974, 1.3, 3.3, 16754784]
        : [3110069, 13884635, 16775922, 11850480, 14201996, 1.12, 3.75, 16769981];
    (S &&
      !I &&
      ((Y = [0, 7970232, 5402249, 10532799][w]),
      (N = Z ? 10266538 : 14477033),
      (T = Z ? 9148060 : 15462387),
      (B = Z ? 1.3 : 1.84),
      (ee = Z ? 0.23 : 0.62)),
      sharedUniforms.light.value.set(N),
      a.sky.value.set(Y),
      a.horizon.value.set(N),
      a.cloud.value.set(T),
      (a.density.value = [0.205, 0.404, 0.573, 0.46][w]),
      (a.night.value = +I),
      V.set(-73, j ? 24 : 71, 53),
      a.dir.value.copy(V).normalize(),
      campusScene.fog.color.set(N),
      (campusScene.fog.density = [0.00335, 0.0068, 0.0135, 0.034][w]),
      i.color.set(Q),
      i.groundColor.set(G),
      (i.intensity = B),
      (t.intensity = ee),
      t.color.set(D),
      (Jt.emissiveIntensity = I ? 0.094 : j ? 0.074 : 0.005),
      (qt.emissiveIntensity = I ? 2.9 : j ? 1.25 : 0.17),
      (Jh.emissiveIntensity = I ? 3.4 : 0.48),
      (ek.opacity = I ? 0.35 : 0.019),
      (Xf.opacity = I ? 0.73 : j ? 0.37 : 0));
    for (let xe of Rh) xe.visible = j || I;
    for (let xe of f)
      ((xe.visible = j || I || xe.position.x === 79 || xe.position.x === -7),
        (xe.userData.watts = xe.intensity =
          xe.position.x === 79
            ? I
              ? 27
              : 13
            : xe.position.x === -7
              ? I
                ? 24
                : 12
              : (I ? 68 : 22) * (xe.position.x === -43.8 ? 0.15 : 1)),
        xe.color.set(16762759));
    Mm.opacity = I ? 0.5 : j ? 0.14 : 0;
    for (let xe of [Fo, pn, Ds, oo])
      (xe.color.set(16777215), (xe.roughness = Z && xe !== oo ? 0.31 : 0.92));
    p.setScalar(999);
  }
  function R(y, w, j, S) {
    let { x: Y, z: N, yaw: T } = j;
    if (sharedUniforms.outbreak.value) {
      for (let [B, ee] of f.entries()) {
        if (ee.position.x === -7) continue;
        let D = Math.sin(y * 1.75 + B * 11) > 0.58 && Math.sin(y * 16 + B * 3.1) > 0.12;
        ((ee.intensity = ee.userData.watts * (D ? 0.036 : 0.61 + 0.19 * Math.sin(y * 4.7 + B))),
          ee.color.set(B % 3 === 0 ? 16726296 : 16758646));
      }
      for (let [B, ee] of Rh.entries())
        ee.visible =
          (I || sharedUniforms.dusk.value === 1) &&
          ((Math.abs(ee.position.x + 7) < 5 && ee.position.z === 100) ||
            (B % 3 !== 1 && (Math.sin(y * 1.3 + B * 3) < 0.6 || Math.sin(y * 13 + B) > 0.31)));
      ((Mm.opacity = I ? 0.105 : 0.02),
        (Jh.emissiveIntensity = I
          ? Math.sin(y * 1.7) > 0.65 && Math.cos(y * 17) < 0
            ? 0.08
            : 1.34
          : 0.22));
    }
    let Q = (B, ee) =>
      (B > 73.5 && B < 82 && Math.abs(ee + 88) < 15) ||
      (Math.abs(B - 103) < 2.4 && Math.abs(ee - 69.9) < 2.7) ||
      (Math.abs(B - 95) < 2.4 && Math.abs(ee + 48) < 2.9) ||
      (Math.abs(B - 28) < 3.11 && ee > -39 && ee < 76) ||
      (Math.abs(B) < 41 && ee < -53 && ee > -65) ||
      (Math.abs(B) < 6.8 && ee < -49 && ee > -53) ||
      (Math.abs(B + 7) < 5.1 && ee > 100 && ee < 111) ||
      (Math.abs(B + 7) > 8.43 && Math.abs(B + 7) < 19.5 && ee >= 111 && ee < 126) ||
      (Math.abs(B + 7) < 19.5 && ee > 125.6 && ee < 140);
    ((sharedUniforms.cover = Q(Y, N)),
      (M.visible = K.visible = Z),
      c?.update(y, w, j, S, Z, sharedUniforms.cover));
    let G = (y + 3.72) % 21.5;
    if (
      ((u.intensity = Z
        ? Math.max(0, 1.1 - Math.abs(G - 5.4) * 8) + Math.max(0, 0.57 - Math.abs(G - 5.67) * 8)
        : 0),
      (a.flash.value = u.intensity),
      m.position.copy(e.position),
      (m.position.x *= -1),
      (a.time.value = y),
      p.distanceToSquared(e.position) > 144 || y - v > 0.095)
    ) {
      let B = vec3(Y, 0, N);
      (t.position.copy(B).add(V),
        t.target.position.copy(B),
        p.copy(e.position),
        (o.shadowMap.needsUpdate = !0),
        (v = y));
    }
    if (((l.visible = S > 0 && (I || Z)), l.visible)) {
      let B = S === 2 ? 2.45 : 1.2;
      (l.position.set(Y - Math.sin(T) * B, S === 2 ? 0.75 : 1, N - Math.cos(T) * B),
        l.target.position.set(Y - Math.sin(T) * (B + 6.8), 0, N - Math.cos(T) * (B + 6.8)),
        (l.intensity = S === 2 ? 74 : 40));
    }
    (Z &&
      k.forEach((B, ee) => {
        B.position.z = 55.5 - ((ee * 17.67 + y * (2.6 + 0.4 * Math.sin(ee))) % 111);
      }),
      x.forEach(({ p: B, w: ee }, D) => {
        B.visible = !Z && !I;
        let xe = y * 0.091 + D * 0.144;
        (B.position.set(
          -19 + Math.sin(xe) * 40,
          23 + Math.sin(D * 7) * 2.3 + Math.cos(xe * 3) * 3,
          -47 - 19 * Math.sin(xe * 0.54 + D * 0.71),
        ),
          (B.rotation.y = Math.sin(xe)),
          (ee[0].rotation.z = 0.48 * Math.sin(y * 4 + D)),
          (ee[1].rotation.z = -ee[0].rotation.z));
      }));
  }
  return {
    set: _,
    update: R,
  };
}
var w5 = "assets/audio/audio-1.mp3";
var _5 = "assets/audio/audio-2.mp3";
var v5 = "assets/audio/audio-3.mp3";
export var j5 = "assets/audio/audio-4.mp3";
export var Rm = [0, 6, 12, 19, 27, 37];
export var tR = [
  [w5, 0.25, 3.1867, 900],
  [_5, 0.25, 2.6261, 2200],
  [v5, 0.25, 1.694, 3600],
];
export var Gh = (o, e, t) => Math.max(0, Math.min(1, (o - e) / (t - e)));
