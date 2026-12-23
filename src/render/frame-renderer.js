/**
 * render/frame-renderer
 * Frame rendering pipeline (reflection/post pass).
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { sharedUniforms } from "./shader-patches.js";
import { campusGroup, campusScene } from "./scene-helpers.js";
import { Ds, Fo, oo, pn } from "../world/decor-and-characters.js";
export function createFrameRenderer(o, e) {
  if (!o.isWebGLRenderer)
    return {
      draw: () => o.render(campusScene, e),
      resize() {},
    };
  let t = innerWidth < 820,
    i = new THREE.Scene(),
    n = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1),
    s = o.extensions.has("EXT_color_buffer_float"),
    r = s ? THREE.HalfFloatType : THREE.UnsignedByteType,
    a = () => (sharedUniforms.performance || t ? 0 : Math.min(4, o.capabilities.maxSamples || 0)),
    m = new THREE.WebGLRenderTarget(1, 1, {
      type: r,
      samples: a(),
      depthTexture: new THREE.DepthTexture(1, 1, THREE.UnsignedIntType),
    }),
    u = new THREE.WebGLRenderTarget(2, 2, {
      type: r,
      depthBuffer: !0,
    }),
    c = new THREE.PerspectiveCamera(),
    l = {
      type: r,
      depthBuffer: !1,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    },
    f = new THREE.WebGLRenderTarget(2, 2, l),
    h = new THREE.WebGLRenderTarget(2, 2, l),
    x = new THREE.WebGLRenderTarget(2, 2, l),
    M = new THREE.WebGLRenderTarget(2, 2, l);
  sharedUniforms.mirror.value = u.texture;
  let k = `
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    d = new THREE.ShaderMaterial({
      depthTest: !1,
      depthWrite: !1,
      vertexShader: k,
      uniforms: {
        src: {
          value: m.texture,
        },
        texel: {
          value: new THREE.Vector2(),
        },
        threshold: {
          value: 1,
        },
      },
      fragmentShader: `varying vec2 vUv;uniform sampler2D src;uniform vec2 texel;uniform float threshold;
  vec3 tap(vec2 o){vec3 c=min(texture2D(src,vUv+o*texel).rgb,vec3(24.));float l=max(dot(c,vec3(.2126,.7152,.0722)),1e-4);
   return c*smoothstep(0.,threshold,l-threshold)/(1.+l*.06);}
  void main(){gl_FragColor=vec4(.25*(tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,1.))+tap(vec2(1.,1.))),1.);}`,
    }),
    K = new THREE.ShaderMaterial({
      depthTest: !1,
      depthWrite: !1,
      vertexShader: k,
      uniforms: {
        src: {
          value: null,
        },
        dirStep: {
          value: new THREE.Vector2(),
        },
      },
      fragmentShader: `varying vec2 vUv;uniform sampler2D src;uniform vec2 dirStep;
  void main(){
   vec3 c=texture2D(src,vUv).rgb*.227;
   c+=(texture2D(src,vUv+dirStep*1.385).rgb+texture2D(src,vUv-dirStep*1.385).rgb)*.316;
   c+=(texture2D(src,vUv+dirStep*3.231).rgb+texture2D(src,vUv-dirStep*3.231).rgb)*.0703;
   gl_FragColor=vec4(c,1.);
  }`,
    }),
    I = {
      outbreak: {
        value: 0,
      },
      fear: {
        value: 0,
      },
      time: sharedUniforms.t,
      uColor: {
        value: m.texture,
      },
      uDepth: {
        value: m.depthTexture,
      },
      uGlow: {
        value: f.texture,
      },
      uHalo: {
        value: x.texture,
      },
      glow: {
        value: 0,
      },
      sharpen: {
        value: 0.32,
      },
      aaMix: {
        value: 0.73,
      },
      texel: {
        value: new THREE.Vector2(),
      },
      zNear: {
        value: e.near,
      },
      zFar: {
        value: e.far,
      },
      dark: sharedUniforms.night,
      evening: sharedUniforms.dusk,
      wet: sharedUniforms.rain,
      overcast: sharedUniforms.grey,
    },
    Z = new THREE.ShaderMaterial({
      uniforms: I,
      depthTest: !1,
      depthWrite: !1,
      vertexShader: k,
      fragmentShader: `
 varying vec2 vUv;uniform sampler2D uColor,uDepth,uGlow,uHalo;
 uniform float zNear,zFar,dark,evening,wet,overcast,outbreak,glow,sharpen,aaMix,fear,time;uniform vec2 texel;
 float viewDepth(vec2 a){
  float z=texture2D(uDepth,a).x;
  return zNear*zFar/(zFar-(zFar-zNear)*z);
 }
 float hash(vec2 p){return fract(52.982*(fract(.06711056*p.x+.00583715*p.y)));}
 float occlusion(vec2 a,float center,float span){
  float delta=(center-viewDepth(a))/span;
  return smoothstep(.07,.58,delta)*(1.-smoothstep(.8,3.,abs(delta)));
 }
 float luma(vec3 c){return dot(c,vec3(.25,.62,.13));}
 void main(){
  vec3 col=texture2D(uColor,vUv).rgb;
  float rand=hash(gl_FragCoord.xy);
  vec2 lens=(vUv-.5)*dot(vUv-.5,vUv-.5)*(.012+.02*fear)*outbreak;
  // Game Mode: a cheap lens splits colour at the edges, harder when hurt.
  if(outbreak>.5){col.r=texture2D(uColor,vUv+lens).r;col.b=texture2D(uColor,vUv-lens).b;}
  float center=viewDepth(vUv);
  vec2 pixel=texel;
  vec3 up=texture2D(uColor,vUv+vec2(0.,pixel.y)).rgb,rt=texture2D(uColor,vUv+vec2(pixel.x,0.)).rgb;
  vec3 dn=texture2D(uColor,vUv-vec2(0.,pixel.y)).rgb,lt=texture2D(uColor,vUv-vec2(pixel.x,0.)).rgb;
  vec2 dir=vec2(luma(dn)-luma(up),luma(rt)-luma(lt));
  float sharp=length(dir);
  dir=dir/(sharp+.001)*pixel*.59;
  vec3 aa=.5*(texture2D(uColor,vUv+dir).rgb+texture2D(uColor,vUv-dir).rgb);
  float edge=smoothstep(.034,.26,sharp);
  // Luma-only sharpening on texture detail, held back on hard edges and capped to avoid halos.
  float lc=luma(col),ln=.25*(luma(up)+luma(dn)+luma(lt)+luma(rt));
  float detail=clamp(sharpen*(1.-edge)*(lc-ln)/max(ln,.03),-.22,.22);
  col*=1.+detail;
  col=mix(col,aa,aaMix*edge);
  if(center<115.){
   float span=clamp(.025*center,.08,.95);
   float radius=clamp(.52/(texel.y*center),3.,24.);
   float ao=0.;float angle=rand*3.14159;
   vec2 axis=vec2(sin(angle),cos(angle));
   for(int i=0;i<6;i++){
    vec2 r=axis*texel*radius*(.09+float(i)*.173);
    float a=occlusion(vUv+r,center,span),b=occlusion(vUv-r,center,span);
    ao+=a+b;
    axis=mat2(-.737,.676,-.676,-.737)*axis;
   }
   col*=1.-min(.37,ao*.061)*(1.-.35*dark);
  }
  // Glow: a tight core and a wide halo around lamps, lit windows, wet glints and the sun.
  vec3 bloom=texture2D(uGlow,vUv).rgb*.55+texture2D(uHalo,vUv).rgb*.45;
  col+=bloom*glow*mix(vec3(1.),vec3(1.05,.98,.9),dark);
  // Grade: white balance, filmic curve, then split toning in perceptual space.
  float day=(1.-dark)*(1.-evening);
  vec3 balance=mix(mix(vec3(1.025,1.,.965),vec3(1.07,.99,.91),evening),vec3(.96,.98,1.04),dark);
  balance=mix(balance,mix(vec3(.985,1.,1.008),vec3(.95,.985,1.04),dark),wet);
  col*=balance*(.98+.14*dark+.04*evening+.1*wet);
  col=max(vec3(0.),col);
  vec3 film=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14),softer=col/(1.+col*.62);
  col=mix(softer,film,.72);
  // Foliage and lawn lean olive, the way they do under a hazy sun.
  float lush=max(0.,col.g-max(col.r,col.b));
  col+=lush*vec3(.26,-.08,.02)*(1.-dark);
  vec3 c=sqrt(clamp(col,0.,1.));
  float l=luma(c);
  // Contrast: a gentle S-curve, a touch firmer on clear days.
  c=mix(c,c*c*(3.-2.*c),.22+.1*day*(1.-overcast)+.06*evening);
  // Vibrance: lift muted colours more than vivid ones so skin, brick and signs stay natural.
  float chroma=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
  float vib=mix(.2,.06,wet)*(1.-dark)+.08*evening;
  c=mix(vec3(l),c,1.+vib*(1.-smoothstep(.05,.45,chroma)));
  // Split toning: cool shadows and warm highlights by day, violet shade and amber light at sunset.
  vec3 shadowTint=mix(mix(vec3(-.01,.002,.016),vec3(-.004,-.006,.026),evening),vec3(-.006,.002,.006),wet);
  vec3 lightTint=mix(mix(vec3(.016,.007,-.016),vec3(.034,.008,-.032),evening),vec3(.004),max(wet,dark));
  c+=(1.-l)*(1.-l)*shadowTint+l*l*lightTint;
  c=mix(vec3(l),c,mix(1.06,.92,wet));
  // Night: dim areas fall to a moonlit blue while lamplight keeps its warmth.
  float dim=1.-smoothstep(.06,.42,l);
  c=mix(c,vec3(l)*vec3(.72,.86,1.12),dark*dim*.6);
  c+=dark*vec3(.004,.007,.016)*(1.-l);
  c*=1.-(.3+.14*dark)*dot(vUv-.5,vUv-.5);
  if(outbreak>.5){
   // Sickly green shade, rust-coloured light, crushed blacks and heavy grain.
   vec3 cool=mix(vec3(.72,.97,.9),vec3(1.1,.97,.84),smoothstep(.38,.92,l));
   c=mix(vec3(l),c,.74-.2*fear)*cool;
   c=max(vec3(0.),(c-mix(.075,.018,dark))*mix(1.07,1.32,dark));
   float rim2=dot(vUv-.5,vUv-.5);
   c*=1.-(.52+.3*fear)*rim2;
   // Heartbeat: the frame darkens and reddens at the edges in a double pulse.
   float beat=pow(max(0.,sin(time*7.8)),12.)+.6*pow(max(0.,sin(time*7.8-.9)),12.);
   c=mix(c,vec3(.22,.0,.0),clamp(fear*(.35+.45*beat)*smoothstep(.06,.32,rim2),0.,.85));
   // A failing exposure flicker and grain that thickens in the dark.
   c*=1.-.035*step(.93,hash(vec2(floor(time*14.),3.)));
   c+=(rand-.5)*(.03+.03*(1.-l));
  }
  col=max(c,vec3(0.))*max(c,vec3(0.));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(rand-.5)*.006;
 }`,
    }),
    V = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), Z);
  ((V.frustumCulled = !1), i.add(V));
  let p = (S, Y) => {
      ((V.material = S), o.setRenderTarget(Y), o.render(i, n));
    },
    v = new THREE.Vector2(),
    _ = -1,
    R = new THREE.Vector3(999, 999, 999);
  function y() {
    o.getDrawingBufferSize(v);
    let S = a();
    (m.samples !== S && (m.dispose(), (m.samples = S)),
      m.setSize(v.x, v.y),
      I.texel.value.set(1 / v.x, 1 / v.y),
      (I.aaMix.value = S ? 0.4 : 0.73),
      u.setSize(Math.max(4, Math.floor(v.x * 0.43)), Math.max(4, Math.floor(v.y * 0.43))));
    let Y = Math.max(2, v.x >> 2),
      N = Math.max(2, v.y >> 2);
    (f.setSize(Y, N),
      h.setSize(Y, N),
      x.setSize(Math.max(2, Y >> 1), Math.max(2, N >> 1)),
      M.setSize(Math.max(2, Y >> 1), Math.max(2, N >> 1)),
      d.uniforms.texel.value.set(1 / v.x, 1 / v.y),
      (_ = -1));
  }
  y();
  function w() {
    let S = sharedUniforms.night.value,
      Y = sharedUniforms.dusk.value,
      N = sharedUniforms.rain.value,
      T = S ? 0.62 : Y ? 1.25 : N ? 1.4 : 2.1;
    ((I.glow.value = sharedUniforms.outbreak.value ? 0.5 : S ? 1.15 : Y ? 0.6 : 0.32),
      (d.uniforms.threshold.value = s ? T : Math.min(0.82, T)),
      p(d, f));
    let Q = f.width,
      G = f.height;
    ((K.uniforms.src.value = f.texture),
      K.uniforms.dirStep.value.set(1 / Q, 0),
      p(K, h),
      (K.uniforms.src.value = h.texture),
      K.uniforms.dirStep.value.set(0, 1 / G),
      p(K, f),
      (K.uniforms.src.value = f.texture),
      K.uniforms.dirStep.value.set(2 / x.width, 0),
      p(K, M),
      (K.uniforms.src.value = M.texture),
      K.uniforms.dirStep.value.set(0, 2 / x.height),
      p(K, x),
      (V.material = Z));
  }
  function j() {
    ((I.outbreak.value = campusScene.userData.outbreak ? 1 : 0),
      (I.fear.value +=
        (((campusScene.userData.outbreak && campusScene.userData.fear) || 0) - I.fear.value) *
        0.12));
    let S = sharedUniforms.t.value;
    if (
      !sharedUniforms.performance &&
      sharedUniforms.rain.value > 0.001 &&
      (_ < 0 || R.distanceToSquared(e.position) > 2.25 || S - _ > (t ? 0.085 : 0.04))
    ) {
      (R.copy(e.position),
        c.copy(e),
        (c.position.y = 0.07 - e.position.y),
        c.rotation.set(-e.rotation.x, e.rotation.y, 0, "YXZ"),
        c.updateMatrixWorld(),
        sharedUniforms.reflectMatrix.value.multiplyMatrices(
          c.projectionMatrix,
          c.matrixWorldInverse,
        ));
      let Y = campusGroup.children.filter(
          (T) => [oo, pn, Ds, Fo].includes(T.material) || T.material.transparent,
        ),
        N = campusScene.children.filter((T) => T.userData.weather && T.visible);
      for (let T of [...Y, ...N]) T.visible = !1;
      (o.setRenderTarget(u), o.render(campusScene, c));
      for (let T of [...Y, ...N]) T.visible = !0;
      ((sharedUniforms.hasReflection.value = 1), (_ = S));
    }
    (o.setRenderTarget(m),
      o.render(campusScene, e),
      sharedUniforms.performance
        ? ((I.glow.value = 0), (I.sharpen.value = 0.2))
        : (w(), (I.sharpen.value = 0.32)),
      p(Z, null));
  }
  return {
    draw: j,
    resize: y,
  };
}
