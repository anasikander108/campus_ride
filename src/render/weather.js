/**
 * render/weather
 * Weather / atmosphere effects (auto-labelled, verify).
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { floodWeightAt } from "../sim/ground-and-collision.js";
import { sharedUniforms } from "./shader-patches.js";
import { campusScene } from "./scene-helpers.js";
import { Th, ck, uk, y5 } from "../vehicles/rides.js";
export function V5(o, e) {
  let t = innerWidth < 820,
    i = [],
    n = {
      value: new THREE.Vector2(),
    },
    s = {
      value: new THREE.Vector2(),
    },
    r = {
      value: 0.001,
    },
    a = {
      time: sharedUniforms.t,
      night: sharedUniforms.night,
      uLight: sharedUniforms.light,
      gust: n,
      drift: s,
      pixel: r,
    };
  function m(Z, V, p) {
    let v = new THREE.InstancedBufferGeometry(),
      _ = new Float32Array(Z * 4);
    (v.setAttribute(
      "position",
      new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0], 3),
    ),
      v.setIndex([0, 1, 2, 2, 1, 3]));
    for (let R = 0; R < _.length; R++) _[R] = Math.random();
    return (
      v.setAttribute("seed", new THREE.InstancedBufferAttribute(_, 4)),
      (v.instanceCount = Z),
      u(
        new THREE.Mesh(
          v,
          new THREE.ShaderMaterial({
            transparent: !0,
            depthWrite: !1,
            side: THREE.DoubleSide,
            uniforms: a,
            vertexShader: V,
            fragmentShader: p,
          }),
        ),
      )
    );
  }
  function u(Z) {
    return (
      (Z.frustumCulled = !1),
      (Z.castShadow = Z.receiveShadow = !1),
      (Z.userData.weather = !0),
      (Z.visible = !1),
      (Z.renderOrder = 6),
      campusScene.add(Z),
      i.push(Z),
      Z
    );
  }
  (m(
    t ? 5200 : 15e3,
    `
  attribute vec4 seed;uniform float time,pixel;uniform vec2 gust,drift;varying vec3 drop;${y5}
  void main(){
   float span=seed.w<.4?11.:34.,tall=seed.w<.4?9.:19.,k=fract(seed.w*17.3);
   float speed=7.4+2.9*k;
   vec3 p;
   p.xz=mod(seed.xz*span+drift*(.8+.4*k)-cameraPosition.xz+span*.5,span)-span*.5+cameraPosition.xz;
   p.y=mod(seed.y*tall-time*speed-cameraPosition.y+tall*.42,tall)-tall*.42+cameraPosition.y;
   vec3 dir=normalize(vec3(gust.x,-speed,gust.y)),eye=p-cameraPosition;
   float d=length(eye);
   if(p.y<.05||roofed(vec2(-p.x,p.z))&&p.y<4.2){gl_Position=vec4(2.,2.,2.,1.);drop=vec3(0.);return;}
   float fine=.0021+.0016*k,w=max(fine,d*pixel*.62);
   vec3 side=normalize(cross(dir,eye));
   float len=speed*(.022+.014*k);
   drop=vec3(position.xy,min(1.,fine/w*2.1)*smoothstep(.35,1.5,d)*(1.-smoothstep(span*.36,span*.5,length(eye.xz)))*(.35+.65*fract(k*5.7)));
   gl_Position=projectionMatrix*viewMatrix*vec4(p+side*position.x*w-dir*position.y*len,1.);
  }`,
    `
  uniform vec3 uLight;uniform float night;varying vec3 drop;
  void main(){
   float a=(1.-abs(drop.x))*smoothstep(0.,.16,drop.y)*(1.-smoothstep(.45,1.,drop.y))*drop.z;
   gl_FragColor=vec4(mix(uLight,vec3(1.),.42)*(1.-.45*night),a*(.62-.2*night));
  }`,
  ),
    m(
      t ? 520 : 1500,
      `
  attribute vec4 seed;uniform float time;varying vec3 crown;varying float pick;${uk}${y5}
  void main(){
   float span=seed.w<.5?9.:22.,beat=time*(2.5+seed.z*1.3)+seed.y*40.,n=floor(beat),age=fract(beat);
   vec2 spot=vec2(h2(vec2(seed.x*311.,n)),h2(vec2(n+3.7,seed.y*277.)))*span;
   vec2 p=mod(spot-cameraPosition.xz+span*.5,span)-span*.5+cameraPosition.xz;
   float d=distance(p,cameraPosition.xz);
   if(roofed(vec2(-p.x,p.y))||d>span*.5){gl_Position=vec4(2.,2.,2.,1.);crown=vec3(0.);pick=0.;return;}
   float size=.028+.05*seed.z;
   vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
   crown=vec3(position.xy,age);pick=(seed.x+n)*(1.);
   gl_Position=projectionMatrix*viewMatrix*vec4(vec3(p.x,-p.x>-98.+(74.-p.y)*.212+.85&&p.x>-23.3&&p.y>-38.85&&p.y<71.5?.205:.075,p.y)+right*position.x*size+vec3(0.,position.y*size*1.5,0.),1.);
  }`,
      `
  uniform vec3 uLight;uniform float night;varying vec3 crown;varying float pick;${uk}
  void main(){
   float a=0.,t=crown.z;
   for(int i=0;i<5;i++){
    float f=float(i),r=h1(pick+f*2.3);
    vec2 q=vec2((f-2.)*.42*t+(r-.5)*.2,(1.3+1.4*r)*t*(1.-t)*1.15);
    vec2 e=(crown.xy-q)*vec2(1.,.8);a+=exp(-dot(e,e)*(110.+90.*r));
   }
   a+=.8*exp(-crown.x*crown.x*5.-crown.y*26.)*(1.-smoothstep(0.,.35,t));
   gl_FragColor=vec4(mix(uLight,vec3(1.),.5)*(1.-.5*night),min(1.,a)*(1.-t)*.6);
  }`,
    ));
  for (let [Z, V, p] of [
    [15, 9, 0.16],
    [29, 6, 0.2],
    [54, 3.6, 0.26],
  ]) {
    let v = Math.round(Z * 6.283 * (Z < 20 ? 13 : Z < 40 ? 8 : 5)),
      _ = new THREE.Mesh(
        new THREE.CylinderGeometry(1, 1, 1, 48, 1, !0),
        new THREE.ShaderMaterial({
          transparent: !0,
          depthWrite: !1,
          side: THREE.DoubleSide,
          uniforms: {
            ...a,
            radius: {
              value: Z,
            },
            cells: {
              value: v,
            },
            rows: {
              value: V,
            },
            strength: {
              value: p,
            },
          },
          vertexShader: `uniform float radius;varying vec3 w;
    void main(){w=vec3(position.x*radius,position.y*34.+12.,position.z*radius);gl_Position=projectionMatrix*viewMatrix*vec4(w.x+cameraPosition.x,w.y,w.z+cameraPosition.z,1.);}`,
          fragmentShader: `uniform float time,radius,cells,rows,strength,night;uniform vec2 gust;uniform vec3 uLight;varying vec3 w;${uk}
    float lane(vec2 p){
     vec2 c=floor(p),f=fract(p);float x0=mod(c.x,cells),x1=mod(c.x+1.,cells);f=f*f*(3.-2.*f);
     return mix(mix(h2(vec2(x0,c.y)),h2(vec2(x1,c.y)),f.x),mix(h2(vec2(x0,c.y+1.)),h2(vec2(x1,c.y+1.)),f.x),f.y);
    }
    float broad(vec2 p){
     vec2 c=floor(p),f=fract(p);float x0=mod(c.x,12.),x1=mod(c.x+1.,12.);f=f*f*(3.-2.*f);
     return mix(mix(h2(vec2(x0,c.y)),h2(vec2(x1,c.y)),f.x),mix(h2(vec2(x0,c.y+1.)),h2(vec2(x1,c.y+1.)),f.x),f.y);
    }
    void main(){
     float turn=atan(w.z,w.x)/6.28318+.5,lean=dot(normalize(vec2(-w.z,w.x)),gust)*.11;
     float u=turn+lean*w.y/(6.283*radius);
     float s=lane(vec2(u*cells,w.y*rows*.13+time*rows*1.15));
     float veil=broad(vec2(turn*12.+time*.22,w.y*.06+time*.35));
     float a=(smoothstep(.5,.98,s)*.85+.22)*(.3+1.1*veil*veil);
     a*=strength*(1.-smoothstep(17.,28.,w.y));
     gl_FragColor=vec4(mix(uLight,vec3(1.),.2)*(1.-.4*night),a);
    }`,
        }),
      );
    (u(_), (_.renderOrder = 5));
  }
  let c = t ? 110 : 240,
    l = Array.from(
      {
        length: c,
      },
      () => ({
        life: 0,
        x: 0,
        y: -9,
        z: 0,
        u: 0,
        v: 0,
        w: 0,
      }),
    ),
    f = new Float32Array(c * 3).fill(-9),
    h = new THREE.BufferGeometry();
  h.setAttribute("position", new THREE.BufferAttribute(f, 3));
  let x = u(
      new THREE.Points(
        h,
        new THREE.ShaderMaterial({
          transparent: !0,
          depthWrite: !1,
          uniforms: {
            ...a,
            tall: {
              value: 800,
            },
          },
          vertexShader:
            "uniform float tall;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=position.y<0.?0.:clamp(.034*tall/-v.z,1.,14.);}",
          fragmentShader:
            "uniform vec3 uLight;uniform float night;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(uLight,vec3(1.),.35)*(1.-.5*night),(1.-smoothstep(.1,1.,d))*.42);}",
        }),
      ),
    ),
    M = 0,
    k = 0,
    d = 0,
    K = 0,
    I = new THREE.Vector2();
  return {
    update(Z, V, p, v, _, R) {
      for (let Q of i) Q.visible = _;
      if (!_) return;
      let y = 1 + 0.5 * Math.sin(Z * 0.43) + 0.32 * Math.sin(Z * 1.13 + 1.2);
      (n.value.set(1.9 * y, 0.75 * Math.sin(Z * 0.31) * y),
        s.value.addScaledVector(n.value, V),
        o.getDrawingBufferSize(I),
        (r.value = (2 * Math.tan((e.fov * Math.PI) / 360)) / I.y),
        (x.material.uniforms.tall.value = I.y),
        ck.set(p.yaw === void 0 ? 999 : p.x, p.z, p.yaw || 0, v === 1 ? 0.8 : 0.14));
      let w = p.velocity || 0,
        j = Math.abs(w),
        S = Math.sign(w),
        Y = Math.sin(p.yaw),
        N = Math.cos(p.yaw),
        T = p.yaw !== void 0 && !R;
      if (T && j > 1.1)
        for (k = Math.min(30, k + V * j * [2.5, 9, 20][v]); k >= 1; k--) {
          let Q = l[(M = (M + 1) % c)],
            G = v === 2 ? (Math.random() < 0.5 ? -0.9 : 0.9) : (Math.random() - 0.5) * 0.09,
            B = (v === 2 ? 1.5 : v === 1 ? 0.75 : 0.1) * S;
          ((Q.life = 0.3 + Math.random() * 0.35),
            (Q.x = p.x + Y * B + N * G),
            (Q.z = p.z + N * B - Y * G),
            (Q.y = 0.08 + Math.random() * 0.1));
          let ee = j * (0.1 + Math.random() * 0.28) * S,
            D = (Math.random() - 0.5) * (v === 2 ? 1.9 : 0.7);
          ((Q.u = Y * ee + N * D),
            (Q.w = N * ee - Y * D),
            (Q.v = 0.5 + Math.random() * Math.min(2.6, j * 0.3)));
        }
      (l.forEach((Q, G) => {
        (Q.life > 0 &&
          ((Q.life -= V), (Q.v -= 9.8 * V), (Q.x += Q.u * V), (Q.y += Q.v * V), (Q.z += Q.w * V)),
          (f[G * 3] = Q.x),
          (f[G * 3 + 1] = Q.life > 0 && Q.y > 0.03 ? Q.y : -9),
          (f[G * 3 + 2] = Q.z));
      }),
        (h.attributes.position.needsUpdate = !0),
        floodWeightAt(p.x, p.z) > 0 &&
          T &&
          Z - d > (j > 0.4 ? 0.26 : 1.6) &&
          ((d = Z),
          Th[(K = (K + 1) % Th.length)].set(
            p.x,
            p.z,
            Z,
            j > 0.4 ? Math.min(1, 0.45 + j * 0.09) : 0.14,
          )));
    },
  };
}
