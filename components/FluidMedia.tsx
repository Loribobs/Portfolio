"use client";

import { useEffect, useRef } from "react";

/**
 * Wraps a project card's media and gives it the same cursor-driven fluid warp as the
 * hero headline. While the pointer is over the card, a WebGL canvas draws the playing
 * video on top of itself and pushes the pixels around where the cursor moves. When the
 * pointer leaves, the ripples settle, the canvas fades out and the plain video shows again.
 *
 * Mouse/trackpad only. Touch screens and reduced-motion visitors just see the video.
 */

/* ---- Tweak the feel here ---- */
const STRENGTH = 0.08; // how far pixels are pushed (share of the frame)
const RADIUS = 0.012; // brush size
const DECAY = 0.965; // how long the ripples linger (higher = longer)
const TRAIL_SCALE = 0.25; // ripple-map resolution vs. canvas
const SETTLE_MS = 2200; // keep animating this long after the pointer leaves

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

// Same ripple simulation as the hero headline
const TRAIL = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uPrev;
uniform vec2 uMouse;
uniform vec2 uDelta;
uniform float uRadius;
uniform float uAspect;
uniform float uDecay;
vec2 dz(vec2 v){ return sign(v) * max(abs(v) - 0.006, 0.0); }
void main(){
  vec2 vel0 = dz(texture2D(uPrev, vUv).rg * 2.0 - 1.0);
  vec4 q = texture2D(uPrev, vUv - vel0 * 0.012);
  vec2 v = dz(q.rg * 2.0 - 1.0) * uDecay;
  vec2 d = vUv - uMouse; d.x *= uAspect;
  float g = exp(-dot(d, d) / uRadius);
  v += uDelta * g;
  gl_FragColor = vec4(clamp(v, -1.0, 1.0) * 0.5 + 0.5, 0.0, 1.0);
}`;

// Draws the video (cover-fitted like the <video> element) displaced by the ripples
const RENDER = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uVideo;
uniform sampler2D uTrail;
uniform float uStrength;
uniform vec2 uCover; // share of the video visible in each axis
vec2 dz(vec2 v){ return sign(v) * max(abs(v) - 0.006, 0.0); }
void main(){
  vec2 vel = dz(texture2D(uTrail, vUv).rg * 2.0 - 1.0);
  vec2 uv = clamp(vUv - vel * uStrength, 0.0, 1.0);
  vec2 t = (uv - 0.5) * uCover + 0.5;
  gl_FragColor = texture2D(uVideo, vec2(t.x, 1.0 - t.y));
}`;

type Props = { className?: string; style?: React.CSSProperties; children: React.ReactNode };

export default function FluidMedia({ className, style, children }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let gl: WebGLRenderingContext | null = null;
    let trailProg: WebGLProgram, renderProg: WebGLProgram;
    let videoTex: WebGLTexture;
    let trails: { tex: WebGLTexture; fb: WebGLFramebuffer }[] = [];
    let cur = 0, cw = 0, ch = 0, tw = 0, th = 0, aspect = 1;
    let video: HTMLVideoElement | null = null;
    let cover = [1, 1];
    let raf = 0, running = false, hovering = false, lastActive = 0;
    let mouse = { x: -10, y: -10 }, last: { x: number; y: number } | null = null, delta = { x: 0, y: 0 };

    const initGL = () => {
      if (gl) return true;
      gl = canvas.getContext("webgl", { premultipliedAlpha: false, alpha: true, antialias: false });
      if (!gl) return false;
      const g = gl;
      const compile = (type: number, src: string) => {
        const s = g.createShader(type)!;
        g.shaderSource(s, src);
        g.compileShader(s);
        if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error("shader");
        return s;
      };
      const program = (frag: string) => {
        const p = g.createProgram()!;
        g.attachShader(p, compile(g.VERTEX_SHADER, VERT));
        g.attachShader(p, compile(g.FRAGMENT_SHADER, frag));
        g.bindAttribLocation(p, 0, "aPos");
        g.linkProgram(p);
        if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error("link");
        return p;
      };
      try {
        trailProg = program(TRAIL);
        renderProg = program(RENDER);
      } catch {
        gl = null;
        return false;
      }
      const buf = g.createBuffer();
      g.bindBuffer(g.ARRAY_BUFFER, buf);
      g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      g.enableVertexAttribArray(0);
      g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
      videoTex = makeTex(1, 1, null);
      return true;
    };

    const makeTex = (w: number, h: number, data: ArrayBufferView | null) => {
      const g = gl!;
      const t = g.createTexture()!;
      g.bindTexture(g.TEXTURE_2D, t);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, data);
      return t;
    };

    /** Line the canvas up exactly with the <video> element and reset the ripples */
    const layout = () => {
      const g = gl!;
      video = wrap.querySelector("video");
      if (!video) return false;
      const wr = wrap.getBoundingClientRect(), vr = video.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.left = `${vr.left - wr.left}px`;
      canvas.style.top = `${vr.top - wr.top}px`;
      canvas.style.width = `${vr.width}px`;
      canvas.style.height = `${vr.height}px`;
      // phone mockups have their side edges faded; copy that onto the canvas
      const mask = getComputedStyle(video).maskImage || getComputedStyle(video).getPropertyValue("-webkit-mask-image");
      canvas.style.maskImage = mask && mask !== "none" ? mask : "";
      canvas.style.setProperty("-webkit-mask-image", canvas.style.maskImage);
      cw = canvas.width = Math.max(2, Math.round(vr.width * dpr));
      ch = canvas.height = Math.max(2, Math.round(vr.height * dpr));
      aspect = cw / ch;
      // cover-fit: which share of the video is visible in each axis
      const vw = video.videoWidth || vr.width, vh = video.videoHeight || vr.height;
      const s = Math.max(vr.width / vw, vr.height / vh);
      cover = [vr.width / (vw * s), vr.height / (vh * s)];

      trails.forEach((t) => { g.deleteTexture(t.tex); g.deleteFramebuffer(t.fb); });
      tw = Math.max(8, Math.round(cw * TRAIL_SCALE));
      th = Math.max(8, Math.round(ch * TRAIL_SCALE));
      const neutral = new Uint8Array(tw * th * 4);
      for (let i = 0; i < neutral.length; i += 4) { neutral[i] = 128; neutral[i + 1] = 128; neutral[i + 3] = 255; }
      trails = [0, 1].map(() => {
        const tex = makeTex(tw, th, neutral);
        const fb = g.createFramebuffer()!;
        g.bindFramebuffer(g.FRAMEBUFFER, fb);
        g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, tex, 0);
        return { tex, fb };
      });
      g.bindFramebuffer(g.FRAMEBUFFER, null);
      return true;
    };

    const u = (p: WebGLProgram, n: string) => gl!.getUniformLocation(p, n);

    const frame = () => {
      raf = 0;
      const g = gl!;
      if (!video) return;
      // trail step
      const src = trails[cur], dst = trails[1 - cur];
      g.bindFramebuffer(g.FRAMEBUFFER, dst.fb);
      g.viewport(0, 0, tw, th);
      g.useProgram(trailProg);
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(g.TEXTURE_2D, src.tex);
      g.uniform1i(u(trailProg, "uPrev"), 0);
      g.uniform2f(u(trailProg, "uMouse"), mouse.x, mouse.y);
      g.uniform2f(u(trailProg, "uDelta"), Math.max(-1, Math.min(1, delta.x)), Math.max(-1, Math.min(1, delta.y)));
      g.uniform1f(u(trailProg, "uRadius"), RADIUS);
      g.uniform1f(u(trailProg, "uAspect"), aspect);
      g.uniform1f(u(trailProg, "uDecay"), DECAY);
      g.drawArrays(g.TRIANGLES, 0, 3);
      cur = 1 - cur;
      delta = { x: 0, y: 0 };

      // current video frame
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(g.TEXTURE_2D, videoTex);
      if (video.readyState >= 2) {
        g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, video);
      }

      g.bindFramebuffer(g.FRAMEBUFFER, null);
      g.viewport(0, 0, cw, ch);
      g.useProgram(renderProg);
      g.uniform1i(u(renderProg, "uVideo"), 0);
      g.activeTexture(g.TEXTURE1);
      g.bindTexture(g.TEXTURE_2D, trails[cur].tex);
      g.uniform1i(u(renderProg, "uTrail"), 1);
      g.uniform1f(u(renderProg, "uStrength"), STRENGTH);
      g.uniform2f(u(renderProg, "uCover"), cover[0], cover[1]);
      g.drawArrays(g.TRIANGLES, 0, 3);

      if (hovering || performance.now() - lastActive < SETTLE_MS) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
        wrap.classList.remove("is-fluid");
      }
    };

    const start = () => {
      lastActive = performance.now();
      if (running) return;
      if (!initGL() || !layout()) return;
      running = true;
      wrap.classList.add("is-fluid");
      raf = requestAnimationFrame(frame);
    };

    const toUv = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height };
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hovering = true;
      last = null;
      start();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !running) return;
      const p = toUv(e);
      if (last) {
        delta.x += (p.x - last.x) * 4;
        delta.y += (p.y - last.y) * 4;
      }
      last = p;
      mouse = p;
      lastActive = performance.now();
    };
    const onLeave = () => {
      hovering = false;
      last = null;
      lastActive = performance.now();
    };

    wrap.addEventListener("pointerenter", onEnter);
    wrap.addEventListener("pointermove", onMove, { passive: true });
    wrap.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className={`fluid-media ${className ?? ""}`} style={style} ref={wrapRef}>
      {children}
      <canvas className="fluid-media-canvas" ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
