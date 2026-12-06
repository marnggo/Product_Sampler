"use client";

import { useEffect, useRef } from "react";

const VERT = "attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}";

// Domain-warped sines read as slow molten ember inside the letters. Dither keeps the gradient from banding.
const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;
void main(){
  vec2 p=gl_FragCoord.xy/r.y*2.6;
  float v=0.;
  for(int i=0;i<4;i++){p+=vec2(sin(p.y*1.3+t*.32),cos(p.x*1.1-t*.27))*.45;v+=sin(p.x+p.y);}
  v=.5+.5*sin(v);
  vec3 deep=vec3(.70,.25,.0),ember=vec3(1.,.416,.102),light=vec3(1.,.62,.30);
  vec3 col=mix(deep,ember,smoothstep(.12,.6,v));
  col=mix(col,light,smoothstep(.78,1.,v));
  col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  gl_FragColor=vec4(col,1.);
}`;

const SCALE = 0.5; // a soft field: half-res is invisible and quarters the fill cost

/**
 * Molten fill for the hero knockout. Sits on top of the static CSS gradient and fades in only once it draws.
 * Zero GPU work while off-screen; skipped entirely for reduced motion, Save-Data, <4 cores, narrow screens, no WebGL.
 */
export function EmberCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (
      !canvas ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      nav.connection?.saveData ||
      (navigator.hardwareConcurrency ?? 8) < 4 ||
      innerWidth < 768
    )
      return;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
    if (!gl) return;

    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return; // stay on the CSS gradient
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); // one oversized triangle
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");

    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * SCALE));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uR, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      gl.uniform1f(uT, (now - t0) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "";
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !raf) raf = requestAnimationFrame(frame);
      else if (!entry.isIntersecting && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(canvas);

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      // No loseContext(): a remount (Strict Mode in dev) gets the same, now dead, context back and the shader never draws.
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100" />;
}
