// Wasser-Animation im Kopfbereich (WebGL, ohne fremde Bibliotheken). Aussehen: css/user.css
(() => {
  const SAND = [0.91, 0.851, 0.71]; // Akzentfarbe #e8d9b5
  const SPEED = 1;

  const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FRAGMENT = `precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 acc;
float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
vec2 mm=(m-.5)*vec2(r.x/r.y,1.);float d=length(p-mm);
p+=.06*normalize(p-mm+1e-4)*exp(-d*3.5)*sin(d*28.-t*3.);
vec2 q=vec2(fbm(p*2.+t*.05),fbm(p*2.+vec2(5.2,1.3)-t*.04));
float f=fbm(p*2.4+2.*q+vec2(0.,t*.07));
vec3 c=mix(vec3(.02,.07,.11),vec3(.05,.25,.34),smoothstep(.2,.8,f));
c=mix(c,acc,pow(smoothstep(.55,.95,f),3.)*.75);
c+=smoothstep(.47,.5,abs(fract(f*10.)-.5))*.05;
c+=acc*.12*exp(-d*5.);
c*=1.-.55*length(uv-vec2(.5,.6));c=mix(c,vec3(.024,.07,.11),smoothstep(0.,.25,.25-uv.y));
gl_FragColor=vec4(c,1.);}`;

  function water(header) {
    const canvas = document.createElement('canvas');
    canvas.className = 'rf-water';
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!gl) return; // Ohne WebGL bleibt der ruhige Farbverlauf aus user.css
    const shader = (type, source) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const at = Object.fromEntries(['r', 't', 'm', 'acc'].map((name) => [name, gl.getUniformLocation(program, name)]));
    header.prepend(canvas);

    const target = [0.65, 0.55];
    const mouse = [0.65, 0.55];
    let time = 8;
    let last = 0;
    let request = 0;
    const draw = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(canvas.clientWidth * scale);
      const h = Math.floor(canvas.clientHeight * scale);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(at.r, w, h);
      gl.uniform1f(at.t, time);
      gl.uniform2f(at.m, mouse[0], mouse[1]);
      gl.uniform3f(at.acc, ...SAND);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const frame = (now) => {
      time += Math.min(0.05, (now - last) / 1000) * SPEED;
      last = now;
      mouse.forEach((value, i) => { mouse[i] += (target[i] - value) * 0.06; });
      draw();
      request = requestAnimationFrame(frame);
    };

    // Wer am Gerät „Bewegung reduzieren“ eingestellt hat, sieht ein stehendes Bild.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      new ResizeObserver(draw).observe(canvas);
      return;
    }
    header.addEventListener('pointermove', (event) => {
      const box = header.getBoundingClientRect();
      target[0] = (event.clientX - box.left) / box.width;
      target[1] = 1 - (event.clientY - box.top) / box.height;
    });
    // Nur rechnen, solange der Kopfbereich zu sehen ist.
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      if (entry.isIntersecting) request = requestAnimationFrame((now) => { last = now; frame(now); });
    }).observe(header);
  }

  function start() {
    const header = document.querySelector('.container-header');
    if (!header) return;
    // Seitentitel in den Kopfbereich holen
    const heading = document.querySelector('main h1');
    if (heading) {
      const box = document.createElement('div');
      box.className = 'grid-child rf-title';
      box.append(heading);
      header.append(box);
    }
    const home = document.querySelector('.brand-logo');
    if (home && new URL(home.href).pathname.replace(/index\.php\/?$/, '') === window.location.pathname.replace(/index\.php\/?$/, '')) document.body.classList.add('rf-start');
    water(header);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
