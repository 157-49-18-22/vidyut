import React, { useEffect, useRef } from 'react'

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const seg = (s: number, a: number, b: number) => clamp((s - a) / (b - a))
const eo = (t: number) => 1 - Math.pow(1 - t, 3)

function track(keys: [number, number][]) {
  const n = keys.length
  const xs = keys.map((k) => k[0])
  const ys = keys.map((k) => k[1])
  const d: number[] = []
  const m: number[] = []
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]))
  m[0] = d[0] || 0
  m[n - 1] = d[n - 2] || 0
  for (let i = 1; i < n - 1; i++)
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0
      m[i + 1] = 0
      continue
    }
    const a = m[i] / d[i]
    const b = m[i + 1] / d[i]
    const h = a * a + b * b
    if (h > 9) {
      const t = 3 / Math.sqrt(h)
      m[i] = t * a * d[i]
      m[i + 1] = t * b * d[i]
    }
  }
  m[0] = 0
  m[n - 1] = 0
  return (x: number) => {
    if (x <= xs[0]) return ys[0]
    if (x >= xs[n - 1]) return ys[n - 1]
    let i = 0
    while (x > xs[i + 1]) i++
    const h = xs[i + 1] - xs[i]
    const t = (x - xs[i]) / h
    const t2 = t * t
    const t3 = t2 * t
    return (
      (2 * t3 - 3 * t2 + 1) * ys[i] +
      (t3 - 2 * t2 + t) * h * m[i] +
      (-2 * t3 + 3 * t2) * ys[i + 1] +
      (t3 - t2) * h * m[i + 1]
    )
  }
}

const M = {
  persp(f: number, a: number, n: number, fa: number) {
    const t = 1 / Math.tan(f / 2)
    return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, (2 * fa * n) / (n - fa), 0]
  },
  mul(a: number[], b: number[]) {
    const o = new Array(16)
    for (let c = 0; c < 4; c++)
      for (let r = 0; r < 4; r++) {
        let s = 0
        for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]
        o[c * 4 + r] = s
      }
    return o
  },
  tr: (x: number, y: number, z: number) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1],
  ry: (a: number) => {
    const c = Math.cos(a)
    const s = Math.sin(a)
    return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]
  },
  rz: (a: number) => {
    const c = Math.cos(a)
    const s = Math.sin(a)
    return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]
  },
  chain: (...ms: number[][]) => ms.reduce((a, b) => M.mul(a, b)),
}

const CAMZ = 6
const FOV = (30 * Math.PI) / 180
const HH = CAMZ * Math.tan(FOV / 2)
const SEG = 96

const STRAND = `
uniform mat4 uVP, uM; uniform int uMode; uniform vec4 uP0,uP1,uP2; uniform float uRev, uTime;
#define PI 3.14159265
vec3 SP(float u, vec4 s1, vec4 s2){
  float L=uP0.x, spr=uP0.y, droop=uP0.z, zs=uP0.w;
  float stem0=uP1.z, kb=uP2.x>0.?uP2.x:1.;
  float lf=stem0+(1.-stem0)*mix(0.5,1.0,s2.x);
  float S=min(u*lf, uRev);
  float stem=uP1.z;
  float th0=s1.x*spr;
  float s0=uP1.x*kb*mix(0.7,1.35,fract(s2.y*3.1));
  float wav=uP1.y*(0.4+abs(s1.x));
  vec2 p=vec2(0.); float ds=S/20.;
  for(int i=0;i<20;i++){
    float s=(float(i)+0.5)*ds; float sb=max(s-stem,0.);
    float sn=sb/kb; float fr=mix(1.6,3.6,fract(s2.w*1.71))*(1.+uP2.y); float sp=0.35+0.55*fract(s2.x*9.13);
    float th=th0*mix(1.-exp(-sb/s0),1.-exp(-pow(sb/s0,2.)),uP1.w)
      + uP1.w*(1.-uP2.z)*th0*0.55*fract(s1.w*5.3+0.2)*sn
      + (wav+uP1.w*mix(0.06,0.2,fract(s2.y*7.1)))*sin(sn*fr+s2.w-uTime*sp*1.4)*smoothstep(0.,0.35,sn)
      - droop/kb*sb*(0.6+0.8*s2.y)*smoothstep(0.,0.1*kb,sb);
    if(droop>0.) th=max(th,-1.62);
    p+=vec2(cos(th),sin(th))*ds;
  }
  p*=L;
  float az=(s2.z-0.5)*1.4;
  vec3 q=vec3(p.x, p.y*cos(az), p.y*sin(az)*zs);
  q.z+=step(0.965,s1.y)*1.7*smoothstep(0.,0.3,S);
  return q;
}`

const VS_STRAND = `#version 300 es
precision highp float;
in vec2 aB; in vec4 aS1; in vec4 aS2;
${STRAND}
uniform vec2 uRes; uniform float uDpr, uFill, uAlpha, uWidth, uFocus, uDof;
uniform vec4 uCut;
uniform vec3 uHi,uMid,uDeep;
out vec3 vCol; out float vA; out float vX; out float vCore;
vec2 scr(vec4 c){ return c.xy/c.w*0.5*uRes; }
void main(){
  float u=aB.x; float e=0.006;
  vec4 c0=uVP*uM*vec4(SP(u,aS1,aS2),1.);
  vec4 ca=uVP*uM*vec4(SP(max(u-e,0.),aS1,aS2),1.);
  vec4 cb=uVP*uM*vec4(SP(min(u+e,1.),aS1,aS2),1.);
  if(c0.w<0.08){ gl_Position=vec4(2.,2.,2.,1.); vA=0.; return; }
  vec2 s0=scr(c0), sa=scr(ca), sb=scr(cb);
  vec2 dir=sb-sa; dir=length(dir)>1e-4?normalize(dir):vec2(1.,0.);
  vec2 n=vec2(-dir.y,dir.x);
  float persp=${CAMZ.toFixed(1)}/c0.w;
  float base=uWidth*uDpr*persp*(0.55+0.9*aS1.y);
  float coc=abs(c0.w-uFocus)*uDof*uDpr;
  float wpx=base+coc;
  vec2 sp=s0+n*aB.y*(wpx*0.5+uDpr*0.9);
  gl_Position=vec4(sp/(0.5*uRes)*c0.w, c0.z, c0.w);
  float vis=uAlpha*step(aS1.w,uFill);
  float kb=uP2.x>0.?uP2.x:1.;
  float lfv=uP1.z+(1.-uP1.z)*mix(0.5,1.0,aS2.x), S=u*lfv;
  vis*=1.-smoothstep(uRev-0.06*kb,uRev+0.0001,S);
  float ub=clamp((S-uP1.z)/(1.-uP1.z),0.,1.);
  vis*=1.-smoothstep(0.55,1.0,ub)*0.9;
  vis*= uP1.z>0. ? mix(0.012,1.,smoothstep(uP1.z,uP1.z+0.3*kb,S)) : mix(0.1,1.,smoothstep(0.,0.35,S));
  vis*=clamp(base/wpx,0.,1.)*(0.3+0.9*aS1.z*aS1.z);
  float xs=s0.x/uRes.x+0.5;
  float side = uCut.y>0.5 ? xs-uCut.x : uCut.x-xs;
  float roff=(fract(aS2.w*3.71+aS1.w*1.3)-0.3)*0.035;
  float beyond=1.-smoothstep(-0.022,0.006,side+roff);
  vis*=mix(1.,uCut.z,beyond);
  float edge=exp(-pow(side*uRes.x/(10.*uDpr),2.))*uCut.w;
  float m=abs(aS1.x)*0.9+u*0.45;
  vec3 col=mix(uHi,uMid,smoothstep(0.05,0.55,m));
  col=mix(col,uDeep,smoothstep(0.55,1.25,m));
  col+=uHi*edge*0.35;
  vCol=col; vA=vis; vX=aB.y; vCore=clamp(base/3.,0.,1.);
}`

const FS_STRAND = `#version 300 es
precision highp float;
in vec3 vCol; in float vA; in float vX; in float vCore; out vec4 o;
void main(){ float prof=exp(-vX*vX*2.4); float hl=exp(-vX*vX*14.)*vCore*0.6; float a=(prof+hl)*vA; o=vec4(vCol*a,a); }`

const VS_BEAD = `#version 300 es
precision highp float;
in vec4 aS1; in vec4 aS2; in vec2 aBd;
${STRAND}
uniform vec2 uRes; uniform float uDpr, uAlpha; uniform vec4 uCut;
out float vA;
void main(){
  float u=aBd.x;
  if(uCut.w>0.001 && aBd.y<0.45){
    float wx0=uCut.x-(fract(aS2.w*3.71+aS1.w*1.3)-0.3)*0.035-0.008;
    float up=0., xp=2., uc=-1.;
    for(int i=1;i<=28;i++){ float uu=float(i)/28.; vec4 cc=uVP*uM*vec4(SP(uu,aS1,aS2),1.);
      if(cc.w<0.08){ up=uu; continue; }
      float xx=cc.x/cc.w*0.5+0.5;
      if(xx<wx0 && xp<1.9){ uc=mix(up,uu,clamp((xp-wx0)/max(xp-xx,1e-4),0.,1.)); break; }
      up=uu; xp=xx; }
    if(uc<0.){ gl_Position=vec4(2.,2.,2.,1.); vA=0.; return; }
    vec4 cw=uVP*uM*vec4(SP(uc,aS1,aS2),1.);
    float r1=fract(aS2.w*7.31+aBd.y*3.7), r2=fract(aS2.w*13.7+aBd.x*5.3);
    cw.x+=(r1-0.5)*0.006*2.*cw.w;
    vA=uAlpha*uCut.w*mix(0.7,1.9,r2)*(0.55+0.45*aS1.z);
    float wsz=min(uRes.x,uRes.y*1.6)/(1440.*uDpr);
    gl_PointSize=min((3.0+r2*r2*10.)*(${CAMZ.toFixed(1)}/cw.w)*mix(0.6,1.,clamp(wsz,0.,1.)),13.)*uDpr;
    vA*=mix(0.55,1.,clamp(wsz*1.6,0.,1.));
    if(r1>0.93){ gl_PointSize=min(gl_PointSize*7.,110.*uDpr); vA*=0.16; }
    gl_Position=cw; return;
  }
  vec4 c=uVP*uM*vec4(SP(u,aS1,aS2),1.);
  if(c.w<0.08){gl_Position=vec4(2.,2.,2.,1.);vA=0.;return;}
  float xs=c.x/c.w*0.5+0.5;
  float side = uCut.y>0.5 ? xs-uCut.x : uCut.x-xs;
  float vis=uAlpha*smoothstep(-0.002,0.01,side);
  float edge=exp(-pow(side*uRes.x/(16.*uDpr),2.));
  vis*=mix(0.35,1.6,edge)*(1.-smoothstep(uRev-0.04,uRev,u))*smoothstep(0.2,0.45,u);
  vA=vis; gl_PointSize=(1.4+aBd.y*2.4)*uDpr*(${CAMZ.toFixed(1)}/c.w);
  gl_Position=c;
}`

const FS_BEAD = `#version 300 es
precision highp float; in float vA; out vec4 o; uniform vec3 uHi;
void main(){ vec2 d=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(d))*vA; o=vec4(uHi*a*1.8,a); }`

const VS_BOKEH = `#version 300 es
precision highp float;
in vec4 aP; uniform vec2 uRes; uniform float uTime, uAlpha, uDpr, uShift;
out float vA;
void main(){
  float sp=0.35+aP.w;
  vec2 p=vec2(fract(aP.x - uTime*0.012*sp - uShift*0.05*sp), fract(aP.y + sin(uTime*0.3+aP.w*9.)*0.01 - uShift*0.03*sp));
  vA=uAlpha*(0.3+0.7*aP.w);
  gl_PointSize=(10.+aP.z*aP.z*150.)*uDpr*uRes.y/(900.*uDpr);
  gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);
}`

const FS_BOKEH = `#version 300 es
precision highp float; in float vA; out vec4 o; uniform vec3 uMid;
void main(){ float d=length(gl_PointCoord-0.5)*2.; float a=(smoothstep(1.,0.55,d)*0.5+smoothstep(1.,0.85,d)*0.2)*vA*0.42; o=vec4(uMid*a,a); }`

const VS_Q = `#version 300 es
in vec2 aQ; out vec2 vUv; void main(){vUv=aQ*0.5+0.5; gl_Position=vec4(aQ,0.,1.);}`

const FS_BLUR = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uT; uniform vec2 uD;
void main(){ vec4 c=texture(uT,vUv)*0.227027;
  c+=(texture(uT,vUv+uD*1.3846)+texture(uT,vUv-uD*1.3846))*0.316216;
  c+=(texture(uT,vUv+uD*3.2308)+texture(uT,vUv-uD*3.2308))*0.070270; o=c; }`

const FS_COMP = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uS,uB1,uB2; uniform vec3 uBg; uniform vec2 uRes;
void main(){
  vec3 s=texture(uS,vUv).rgb, b1=texture(uB1,vUv).rgb, b2=texture(uB2,vUv).rgb;
  vec3 c=s+b1*0.26+b2*0.34;
  c=vec3(1.)-exp(-c*0.95);
  o=vec4(uBg+c*(1.-uBg),1.);
}`

const HEX = (h: string): [number, number, number] => [
  parseInt(h.slice(1, 3), 16) / 255,
  parseInt(h.slice(3, 5), 16) / 255,
  parseInt(h.slice(5, 7), 16) / 255,
]
const lin = (c: [number, number, number]): [number, number, number] =>
  c.map((v) => Math.pow(v, 2.0)) as [number, number, number]

// Vidyutek Logo Palette: Electric Cyan + Deep Teal + Deep Navy
const C_HI = lin(HEX('#e8fcff'))
const C_MID = lin(HEX('#00d8ff'))
const C_DEEP = lin(HEX('#00839e'))
const C_BG = HEX('#0a1322')

const aGrowTrack = track([
  [0.15, 0],
  [0.4, 0.28],
  [0.65, 0.48],
  [1.0, 0.74],
  [1.5, 0.92],
  [2.1, 1],
])

export const EnergyFibresCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const gl = cv.getContext('webgl2', {
      antialias: false,
      alpha: false,
      premultipliedAlpha: false,
    })
    if (!gl) return

    const hasFloat = !!gl.getExtension('EXT_color_buffer_float')
    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const shd = (t: number, src: string) => {
      const s = gl.createShader(t)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = (v: string, f: string) => {
      const p = gl.createProgram()! as WebGLProgram & {
        u: Record<string, WebGLUniformLocation | null>
      }
      gl.attachShader(p, shd(gl.VERTEX_SHADER, v))
      gl.attachShader(p, shd(gl.FRAGMENT_SHADER, f))
      gl.bindAttribLocation(p, 0, 'aQ')
      gl.linkProgram(p)
      p.u = {}
      const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS)
      for (let i = 0; i < n; i++) {
        const a = gl.getActiveUniform(p, i)
        if (a) p.u[a.name] = gl.getUniformLocation(p, a.name)
      }
      return p
    }

    const pS = prog(VS_STRAND, FS_STRAND)
    const pB = prog(VS_BEAD, FS_BEAD)
    const pK = prog(VS_BOKEH, FS_BOKEH)
    const pBl = prog(VS_Q, FS_BLUR)
    const pC = prog(VS_Q, FS_COMP)

    const rndF = (seed: number) => {
      let a = seed
      return () => {
        a |= 0
        a = (a + 0x6d2b79f5) | 0
        let t = Math.imul(a ^ (a >>> 15), 1 | a)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
      }
    }

    const buf = (data: Float32Array, loc: number, size: number, div: number) => {
      const b = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, b)
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
      if (loc < 0) return
      gl.enableVertexAttribArray(loc)
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0)
      if (div) gl.vertexAttribDivisor(loc, div)
    }

    // Build Hero Fan set
    const n = 300
    const nb = 700
    const rnd = rndF(11)
    const randn = () => {
      let u = 0
      let v = 0
      while (!u) u = rnd()
      while (!v) v = rnd()
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * v)
    }
    const heroK = () => {
      const sg = rnd() < 0.5 ? -1 : 1
      let a = Math.pow(rnd(), 0.55)
      if (rnd() < 0.55) a = Math.round(a * 7) / 7 + randn() * 0.03
      return clamp(sg * (0.04 + 0.7 * a), -0.8, 0.8)
    }

    const s1 = new Float32Array(n * 4)
    const s2 = new Float32Array(n * 4)
    for (let i = 0; i < n; i++) {
      s1.set([heroK(), rnd(), rnd(), rnd()], i * 4)
      s2.set([rnd(), 0.8 + rnd() * 0.45, rnd(), rnd() * 6.2832], i * 4)
    }
    const base = new Float32Array((SEG + 1) * 4)
    for (let i = 0; i <= SEG; i++) base.set([i / SEG, -1, i / SEG, 1], i * 4)

    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    buf(base, gl.getAttribLocation(pS, 'aB'), 2, 0)
    buf(s1, gl.getAttribLocation(pS, 'aS1'), 4, 1)
    buf(s2, gl.getAttribLocation(pS, 'aS2'), 4, 1)

    const b1 = new Float32Array(nb * 4)
    const b2 = new Float32Array(nb * 4)
    const bd = new Float32Array(nb * 2)
    for (let i = 0; i < nb; i++) {
      const k = Math.floor(rnd() * n)
      b1.set(s1.subarray(k * 4, k * 4 + 4), i * 4)
      b2.set(s2.subarray(k * 4, k * 4 + 4), i * 4)
      bd.set([0.15 + 0.85 * Math.pow(rnd(), 0.6), rnd()], i * 2)
    }
    const vaoB = gl.createVertexArray()
    gl.bindVertexArray(vaoB)
    buf(b1, gl.getAttribLocation(pB, 'aS1'), 4, 1)
    buf(b2, gl.getAttribLocation(pB, 'aS2'), 4, 1)
    buf(bd, gl.getAttribLocation(pB, 'aBd'), 2, 1)

    const NK = 30
    const kp = new Float32Array(NK * 4)
    const rndK = rndF(77)
    for (let i = 0; i < NK; i++) kp.set([rndK(), rndK(), rndK(), rndK()], i * 4)
    const vaoK = gl.createVertexArray()
    gl.bindVertexArray(vaoK)
    buf(kp, gl.getAttribLocation(pK, 'aP'), 4, 1)

    const vaoQ = gl.createVertexArray()
    gl.bindVertexArray(vaoQ)
    buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 0, 2, 0)
    gl.bindVertexArray(null)

    const mkFbo = (w: number, h: number) => {
      const t = gl.createTexture()!
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        hasFloat ? gl.RGBA16F : gl.RGBA8,
        Math.max(1, w),
        Math.max(1, h),
        0,
        gl.RGBA,
        hasFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE,
        null,
      )
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      const f = gl.createFramebuffer()!
      gl.bindFramebuffer(gl.FRAMEBUFFER, f)
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0)
      return { f, t, w: Math.max(1, w), h: Math.max(1, h) }
    }

    let DPR = 1
    let W = 1
    let H = 1
    let HW = HH
    let fS = mkFbo(2, 2)
    let fA = mkFbo(1, 1)
    let fB = mkFbo(1, 1)
    let fC = mkFbo(1, 1)
    let fD = mkFbo(1, 1)

    const resize = () => {
      const rect = cv.parentElement?.getBoundingClientRect()
      const cw = rect?.width || window.innerWidth
      const ch = rect?.height || window.innerHeight
      DPR = Math.min(window.devicePixelRatio || 1, 1.6)
      W = Math.max(4, Math.round(cw * DPR))
      H = Math.max(4, Math.round(ch * DPR))
      cv.width = W
      cv.height = H
      HW = (HH * cw) / Math.max(1, ch)
      fS = mkFbo(W, H)
      fA = mkFbo(W >> 2, H >> 2)
      fB = mkFbo(W >> 2, H >> 2)
      fC = mkFbo(W >> 3, H >> 3)
      fD = mkFbo(W >> 3, H >> 3)
    }

    resize()
    window.addEventListener('resize', resize)

    const wx = (sx: number) => (sx - 0.5) * 2 * HW
    const wy = (sy: number) => (0.5 - sy) * 2 * HH
    const fanM = (ox: number, oy: number, ang: number, yaw: number, z: number) =>
      M.chain(
        M.tr(wx(ox), wy(oy), z),
        [-1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
        M.rz(ang),
        M.ry(yaw),
      )

    const blur = (
      src: ReturnType<typeof mkFbo>,
      dst: ReturnType<typeof mkFbo>,
      dx: number,
      dy: number,
    ) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f)
      gl.viewport(0, 0, dst.w, dst.h)
      gl.useProgram(pBl)
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, src.t)
      gl.uniform1i(pBl.u.uT, 0)
      gl.uniform2f(pBl.u.uD, dx / src.w, dy / src.h)
      gl.bindVertexArray(vaoQ)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    let raf = 0
    let t0: number | null = null

    const renderFrame = (now: number) => {
      if (t0 === null) t0 = now
      const introT = RM ? 9 : (now - t0) / 1000
      const time = now / 1000
      const scrollP = clamp(window.scrollY / Math.max(1, window.innerHeight))

      const grow = RM ? 1 : aGrowTrack(introT)
      const fill = RM ? 1 : lerp(0.3, 1, eo(clamp((introT - 0.3) / 1.7)))
      const settle = RM ? 1 : seg(introT, 1.9, 3.0)
      const beyond = lerp(1, 0.3, settle)
      const P = window.innerWidth < 820
      const oy = P ? 0.38 : 0.54
      const yaw = scrollP * 0.25
      const dolly = scrollP * 1.4
      const mat = fanM(1.0 + scrollP * 0.08, oy, 0, yaw, dolly)
      const VP = M.mul(M.persp(FOV, W / H, 0.05, 60), M.tr(0, 0, -CAMZ))

      gl.bindFramebuffer(gl.FRAMEBUFFER, fS.f)
      gl.viewport(0, 0, W, H)
      gl.clearColor(0, 0, 0, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE)

      // Draw Strands
      gl.useProgram(pS)
      gl.uniformMatrix4fv(pS.u.uVP, false, VP)
      gl.uniformMatrix4fv(pS.u.uM, false, mat)
      gl.uniform1i(pS.u.uMode, 0)
      gl.uniform4f(pS.u.uP0, 2.1 * HW * (P ? 1.5 : 1), P ? 2.0 : 2.05, 0, 0.45)
      gl.uniform4f(pS.u.uP1, 0.3, 0.012, 0, 1)
      gl.uniform4f(pS.u.uP2, 0, 0, 0, 0)
      gl.uniform1f(pS.u.uRev, grow)
      gl.uniform1f(pS.u.uTime, time)
      gl.uniform2f(pS.u.uRes, W, H)
      gl.uniform1f(pS.u.uDpr, DPR)
      gl.uniform4f(pS.u.uCut, 0.47 + scrollP * 0.08, 1, beyond, settle * 0.6)
      gl.uniform1f(pS.u.uFill, fill)
      gl.uniform1f(pS.u.uAlpha, 1)
      gl.uniform1f(pS.u.uWidth, 2.1)
      gl.uniform1f(pS.u.uFocus, CAMZ - dolly * 0.9)
      gl.uniform1f(pS.u.uDof, 2.2)
      gl.uniform3fv(pS.u.uHi, C_HI)
      gl.uniform3fv(pS.u.uMid, C_MID)
      gl.uniform3fv(pS.u.uDeep, C_DEEP)
      gl.bindVertexArray(vao)
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, n)

      // Draw Beads
      if (settle > 0.01) {
        gl.useProgram(pB)
        gl.uniformMatrix4fv(pB.u.uVP, false, VP)
        gl.uniformMatrix4fv(pB.u.uM, false, mat)
        gl.uniform1i(pB.u.uMode, 0)
        gl.uniform4f(pB.u.uP0, 2.1 * HW * (P ? 1.5 : 1), P ? 2.0 : 2.05, 0, 0.45)
        gl.uniform4f(pB.u.uP1, 0.3, 0.012, 0, 1)
        gl.uniform4f(pB.u.uP2, 0, 0, 0, 0)
        gl.uniform1f(pB.u.uRev, grow)
        gl.uniform1f(pB.u.uTime, time)
        gl.uniform2f(pB.u.uRes, W, H)
        gl.uniform1f(pB.u.uDpr, DPR)
        gl.uniform4f(pB.u.uCut, 0.47 + scrollP * 0.08, 1, beyond, settle * 0.6)
        gl.uniform1f(pB.u.uAlpha, settle * 0.6)
        gl.uniform3fv(pB.u.uHi, C_HI)
        gl.bindVertexArray(vaoB)
        gl.drawArraysInstanced(gl.POINTS, 0, 1, nb)
      }

      // Draw Bokeh
      const bokehAlpha = RM ? 1 : seg(introT, 0.9, 1.8)
      if (bokehAlpha > 0.01) {
        gl.useProgram(pK)
        gl.uniform2f(pK.u.uRes, W, H)
        gl.uniform1f(pK.u.uTime, time)
        gl.uniform1f(pK.u.uAlpha, bokehAlpha)
        gl.uniform1f(pK.u.uDpr, DPR)
        gl.uniform1f(pK.u.uShift, scrollP * 2.5)
        gl.uniform3fv(pK.u.uMid, C_MID)
        gl.bindVertexArray(vaoK)
        gl.drawArraysInstanced(gl.POINTS, 0, 1, NK)
      }

      gl.disable(gl.BLEND)

      blur(fS, fA, 1, 0)
      blur(fA, fB, 0, 1)
      blur(fB, fA, 2, 0)
      blur(fA, fB, 0, 2)
      blur(fB, fC, 1, 0)
      blur(fC, fD, 0, 1)
      blur(fD, fC, 2, 0)
      blur(fC, fD, 0, 2)

      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      gl.viewport(0, 0, W, H)
      gl.useProgram(pC)
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, fS.t)
      gl.uniform1i(pC.u.uS, 0)
      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, fB.t)
      gl.uniform1i(pC.u.uB1, 1)
      gl.activeTexture(gl.TEXTURE2)
      gl.bindTexture(gl.TEXTURE_2D, fD.t)
      gl.uniform1i(pC.u.uB2, 2)
      gl.uniform3fv(pC.u.uBg, C_BG)
      gl.uniform2f(pC.u.uRes, W, H)
      gl.bindVertexArray(vaoQ)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

      raf = requestAnimationFrame(renderFrame)
    }

    raf = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full block"
      aria-hidden="true"
    />
  )
}
