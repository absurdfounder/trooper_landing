'use client';

import { useEffect, useRef } from 'react';

/**
 * The sky behind Trooper's heroes. A small WebGL shader draws soft clouds that drift
 * and stay clear behind the headline. Light mode is a day sky that fades into the white
 * page. Dark mode is the same clouds by moonlight, over stars, fading into the dark page.
 *
 * It stays cheap: about half the screen's resolution, 30 frames a second at most, and
 * only while the hero is on screen and the tab is visible. Reduced motion gets one still
 * frame. Without WebGL, soft CSS clouds show instead. Styles are in app/css/sky.css.
 */

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_night;

float hash(vec2 p){
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y;
}
const mat2 R = mat2(1.6, -1.2, 1.2, 1.6);
float fbm4(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ v += a * noise(p); p = R * p; a *= 0.5; } return v; }
float fbm6(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 6; i++){ v += a * noise(p); p = R * p; a *= 0.5; } return v; }

float density(vec2 q, float t, float aspect){
  float wx = fbm4(vec2(q.x * 1.2 + t * 0.010, q.y * 1.2));
  float wy = fbm4(vec2(q.x * 1.2 + 5.2, q.y * 1.2 + 1.3 + t * 0.006));
  float n = fbm6(vec2(q.x * 2.2 + wx * 0.9 + t * 0.020, q.y * 3.4 + wy * 0.9));
  float band = 0.32 * pow(clamp((q.y - 0.25) / 0.75, 0.0, 1.0), 1.3);
  vec2 c = vec2((q.x - aspect * 0.5) / (aspect * 0.26), (q.y - 0.42) / 0.30);
  float clear = 0.22 * exp(-dot(c, c));
  return max(n + band - 0.62 - clear, 0.0) * 2.6;
}

void main(){
  float aspect = u_res.x / u_res.y;
  // q: x in hero heights, y from 0 at the top to 1 at the bottom
  vec2 q = vec2(gl_FragCoord.x / u_res.y, 1.0 - gl_FragCoord.y / u_res.y);
  float t = u_time;
  float d0 = density(q, t, aspect);
  if (d0 <= 0.0) { gl_FragColor = vec4(0.0); return; }
  vec2 sun = vec2(-0.012, -0.020);
  float acc = 0.0;
  for (int i = 1; i < 6; i++) acc += density(q + sun * float(i), t, aspect);
  float trans = exp(-acc * 0.55);
  float powder = 1.0 - exp(-d0 * 4.0);
  float light = trans * (0.55 + 0.45 * powder);
  float alpha = 1.0 - exp(-d0 * 3.2);
  vec3 shadow = vec3(168.0, 184.0, 208.0) / 255.0;
  vec3 amb = vec3(0.80, 0.86, 0.94);
  vec3 lit = vec3(1.0, 0.995, 0.985);
  vec3 col = shadow + (amb - shadow) * clamp(light * 1.6, 0.0, 1.0) + (lit - amb) * clamp((light - 0.55) / 0.45, 0.0, 1.0);
  float fadew = pow(clamp((q.y - 0.72) / 0.28, 0.0, 1.0), 1.5);
  col += (1.0 - col) * fadew;
  // Night: the same clouds, moonlit. Deep slate in shadow, a cool silver rim where
  // the light catches them, thinner overall, and they fade out into the black page
  // at the bottom instead of into white.
  vec3 nShadow = vec3(0.11, 0.14, 0.24);
  vec3 nAmb = vec3(0.24, 0.30, 0.45);
  vec3 nLit = vec3(0.66, 0.73, 0.88);
  vec3 ncol = nShadow + (nAmb - nShadow) * clamp(light * 1.5, 0.0, 1.0) + (nLit - nAmb) * clamp((light - 0.6) / 0.4, 0.0, 1.0) * 0.55;
  float nalpha = alpha * 0.72 * (1.0 - pow(clamp((q.y - 0.55) / 0.40, 0.0, 1.0), 1.2));
  col = mix(col, ncol, u_night);
  alpha = mix(alpha, nalpha, u_night);
  gl_FragColor = vec4(col * alpha, alpha);
}`;

export default function HeroSky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true, powerPreference: 'low-power' });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(program, 'u_res');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uNight = gl.getUniformLocation(program, 'u_night');

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isLight = () => document.documentElement.dataset.theme === 'light';
    // A fixed starting point in the clouds' slow drift, so every visit opens on a good sky.
    const T0 = 40;
    let start = performance.now();
    let frame = 0;
    let last = 0;
    let onScreen = true;
    let drawn = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const scale = rect.width < 640 ? 0.45 : 0.5;
      const w = Math.max(1, Math.round(rect.width * scale));
      const h = Math.max(1, Math.round(rect.height * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (now: number) => {
      resize();
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, T0 + ((now - start) / 1000) * 0.8);
      gl.uniform1f(uNight, isLight() ? 0 : 1);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!drawn) {
        drawn = true;
        canvas.dataset.ready = 'true';
      }
    };

    const loop = (now: number) => {
      frame = 0;
      if (!onScreen || document.hidden) return;
      if (now - last >= 33) {
        last = now;
        draw(now);
      }
      if (!calm.matches) frame = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (frame) return;
      if (calm.matches) {
        draw(performance.now());
        return;
      }
      frame = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) kick();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      if (calm.matches) draw(performance.now());
    });
    ro.observe(canvas);
    // A theme switch repaints at once, so the sky changes with the page.
    const themeObserver = new MutationObserver(() => {
      if (calm.matches || !frame) draw(performance.now());
      kick();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const onVisible = () => {
      if (!document.hidden) kick();
    };
    document.addEventListener('visibilitychange', onVisible);
    start = performance.now();
    kick();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  return (
    <div aria-hidden className="sky-layer pointer-events-none absolute inset-x-0 top-0 z-0 overflow-hidden">
      <div className="sky-stars absolute inset-0" />
      <div className="sky-stars sky-stars-twinkle absolute inset-0" />
      <canvas ref={canvasRef} className="sky-clouds absolute inset-0 h-full w-full" />
      {/* Soft CSS clouds that show until the shader has drawn, and stay when WebGL is missing. */}
      <div className="sky-cssclouds absolute inset-0">
        <span className="sky-cc sky-cc-1" />
        <span className="sky-cc sky-cc-2" />
        <span className="sky-cc sky-cc-3" />
        <span className="sky-cc sky-cc-4" />
        <span className="sky-cc sky-cc-5" />
      </div>
    </div>
  );
}
