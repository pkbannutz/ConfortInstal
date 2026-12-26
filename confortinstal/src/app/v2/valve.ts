import * as THREE from 'three';

/**
 * Robinetul 3D: conductă de cupru, corp de alamă, roată roșie și jetul de apă.
 * `flow` merge de la 1 (deschis) la 0 (închis). Întoarce funcții de control și curățare.
 */
export function createValve(canvas: HTMLCanvasElement, onFlow: (f: number) => void) {
  const TURN = Math.PI * 2.2; // cât trebuie învârtit până la închidere
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  // Studio: cameră întunecată cu softbox-uri, ca reflexiile pe metal să fie curate.
  const studio = new THREE.Scene();
  studio.background = new THREE.Color('#15171b');
  const box = (x: number, y: number, z: number, w: number, h: number, power: number, color = '#ffffff') => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m);
  };
  box(0, 9, 3, 16, 3.4, 9); box(-9, 2, 5, 2.4, 11, 6); box(9, 3, 4, 3, 9, 4, '#ffe6cc'); box(0, -8, 5, 12, 2, 1.6, '#9cc4ff'); box(3, 3, 11, 3, 2, 3); box(0, 1.5, 12, 22, 1.6, 3.4, '#fff1e4');
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(studio, 0.025).texture;

  const scene = new THREE.Scene();
  scene.environment = env;
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  const key = new THREE.DirectionalLight('#ffffff', 1.6); key.position.set(-3, 6, 6); scene.add(key);

  const copper = new THREE.MeshPhysicalMaterial({ color: '#f39a63', metalness: 1, roughness: 0.24, clearcoat: 0.4, clearcoatRoughness: 0.2 });
  const brass = new THREE.MeshPhysicalMaterial({ color: '#e2ab4a', metalness: 1, roughness: 0.24 });
  const steel = new THREE.MeshPhysicalMaterial({ color: '#d5d8dd', metalness: 1, roughness: 0.18 });
  const paint = new THREE.MeshPhysicalMaterial({ color: '#dd0f1b', metalness: 0, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.06 });

  const rig = new THREE.Group(); scene.add(rig);
  const add = (g: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number], r: [number, number, number] = [0, 0, 0], to: THREE.Object3D = rig) => {
    const o = new THREE.Mesh(g, m); o.position.set(...p); o.rotation.set(...r); to.add(o); return o;
  };
  const Z = Math.PI / 2;
  // conducta orizontală, cu mufe
  add(new THREE.CylinderGeometry(0.44, 0.44, 40, 72), copper, [0, 0, 0], [0, 0, Z]);
  for (const s of [-1, 1]) {
    add(new THREE.CylinderGeometry(0.68, 0.68, 0.5, 6), brass, [s * 1.02, 0, 0], [0, 0, Z]);
    add(new THREE.CylinderGeometry(0.55, 0.55, 0.46, 64), brass, [s * 1.46, 0, 0], [0, 0, Z]);
    add(new THREE.TorusGeometry(0.55, 0.05, 20, 72), brass, [s * 1.69, 0, 0], [0, Z, 0]);
    add(new THREE.CylinderGeometry(0.54, 0.54, 0.8, 64), copper, [s * 4.6, 0, 0], [0, 0, Z]);
    for (const e of [-0.4, 0.4]) add(new THREE.TorusGeometry(0.52, 0.045, 16, 64), copper, [s * 4.6 + e, 0, 0], [0, Z, 0]);
  }
  // corpul și gura de curgere
  add(new THREE.SphereGeometry(0.84, 72, 48), brass, [0, 0, 0]);
  const spout = [[0.4, 0], [0.5, -0.1], [0.5, -0.55], [0.6, -0.62], [0.6, -0.95], [0.48, -1.02], [0.46, -1.45], [0.56, -1.55], [0.56, -1.72], [0.4, -1.72], [0.36, -1.4]].map(([x, y]) => new THREE.Vector2(x, y));
  add(new THREE.LatheGeometry(spout, 80), brass, [0, -0.5, 0]);
  // tija și roata
  add(new THREE.CylinderGeometry(0.42, 0.5, 0.6, 6), brass, [0, 0, 0.95], [Z, 0, 0]);
  add(new THREE.CylinderGeometry(0.17, 0.17, 1.1, 40), steel, [0, 0, 1.45], [Z, 0, 0]);
  const wheel = new THREE.Group(); wheel.position.z = 1.9; rig.add(wheel);
  add(new THREE.TorusGeometry(1.34, 0.17, 40, 160), paint, [0, 0, 0], [0, 0, 0], wheel);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + Z;
    const v = (r: number, z: number, o = 0) => new THREE.Vector3(Math.cos(a + o) * r, Math.sin(a + o) * r, z);
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v(0.2, -0.12), v(0.6, -0.16, 0.05), v(1, -0.08, 0.03), v(1.32, 0)]), 32, 0.105, 20), paint, [0, 0, 0], [0, 0, 0], wheel);
    // umflături pentru priză, între spițe
    const k = a + Math.PI / 5; add(new THREE.SphereGeometry(0.215, 32, 24), paint, [Math.cos(k) * 1.36, Math.sin(k) * 1.36, 0], [0, 0, 0], wheel);
  }
  add(new THREE.CylinderGeometry(0.34, 0.38, 0.3, 56), paint, [0, 0, -0.06], [Z, 0, 0], wheel);
  add(new THREE.CylinderGeometry(0.19, 0.19, 0.2, 6), steel, [0, 0, 0.16], [Z, 0, 0], wheel);
  add(new THREE.SphereGeometry(0.12, 32, 20), steel, [0, 0, 0.24], [0, 0, 0], wheel);

  // apa
  const water = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { t: { value: 0 }, r: { value: 0.36 } },
    vertexShader: `uniform float t; uniform float r; varying vec3 vN; varying vec3 vV; varying vec2 vU;
      void main(){ vU=uv; float y=(1.-uv.y)*9.; float a=uv.x*6.2831853;
        float w=sin(a*3.+y*2.6-t*13.)*.05+sin(a*5.-y*4.1-t*19.)*.03+sin(y*6.-t*24.+a)*.035;
        float grow=min(1.,y*.9); float R=r*(1.+w*grow*2.2)*(1.-.16*smoothstep(0.,2.5,y)+.05*y*.3);
        float d=(cos(a*3.+y*2.6-t*13.)*.42+cos(a*5.-y*4.1-t*19.)*.34)*grow;
        vec3 p=vec3(cos(a)*R,-y,sin(a)*R);
        vN=normalize(normalMatrix*vec3(cos(a+d),sin(y*6.-t*24.+a)*.32,sin(a+d))); vec4 m=modelViewMatrix*vec4(p,1.); vV=normalize(-m.xyz); gl_Position=projectionMatrix*m; }`,
    fragmentShader: `varying vec3 vN; varying vec3 vV; varying vec2 vU;
      void main(){ vec3 n=normalize(vN); float f=pow(1.-abs(dot(n,vV)),1.7);
        float s=pow(max(dot(reflect(-normalize(vec3(-.5,.7,.8)),n),vV),0.),26.); float s2=pow(max(dot(reflect(-normalize(vec3(.8,.2,.6)),n),vV),0.),14.);
        vec3 c=mix(vec3(.16,.52,.95),vec3(.86,.96,1.),f); c+=vec3(1.)*s*1.1+vec3(.5,.75,1.)*s2*.35;
        gl_FragColor=vec4(c,clamp(.5+f*.45+s,0.,1.)*smoothstep(0.,.02,1.-vU.y)); }`,
  });
  const jet = add(new THREE.CylinderGeometry(1, 1, 1, 72, 220, true), water, [0, -2.1, 0]);
  jet.frustumCulled = false; jet.renderOrder = -1;
  const N = 70;
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshPhysicalMaterial({ color: '#8cc8ff', metalness: 0.1, roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.86 }), N);
  drops.frustumCulled = false; rig.add(drops);
  const st = Array.from({ length: N }, (_, i) => ({ y: -99, x: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 0, wait: (i / N) * 0.9 }));
  const M = new THREE.Matrix4();

  let angle = 0, target = 0, auto = false, flow = 1, sent = -1, alive = true, visible = true, raf = 0, last = performance.now(), tx = 0, ty = 0;
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    // roata ocupă cam o treime din înălțime, dar nu iese din ecran pe telefon
    const span = Math.max(8.3, 4.5 / camera.aspect);
    camera.position.set(0, 0, span / 2 / Math.tan((26 * Math.PI) / 360) + 1.9); camera.updateProjectionMatrix();
    rig.position.set(0.63, 0.36 - span * 0.03, 0); // roata ajunge exact în centru
  };
  const ro = new ResizeObserver(size); ro.observe(canvas); size();

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    const dt = Math.min(0.04, (now - last) / 1000); last = now;
    if (auto) { target = Math.min(TURN, target + dt * TURN * 0.62); if (target >= TURN) auto = false; }
    angle += (target - angle) * Math.min(1, dt * 14);
    const p = Math.min(1, Math.max(0, angle / TURN)); flow = p > 0.985 ? 0 : 1 - p;
    wheel.rotation.z = -angle; wheel.position.z = 1.9 - p * 0.28;
    rig.rotation.set(0.2 + ty * 0.05, -0.34 + tx * 0.09, 0);
    if (Math.abs(flow - sent) > 0.004 || (flow === 0 && sent !== 0)) { sent = flow; onFlow(flow); }
    water.uniforms.t.value = now / 1000; water.uniforms.r.value = 0.37 * Math.pow(flow, 0.6); jet.visible = flow > 0.06;
    for (let i = 0; i < N; i++) {
      const d = st[i];
      if (d.y < -9) {
        d.wait -= dt; d.s = 0;
        if (d.wait <= 0 && flow > 0.01) {
          const a = Math.random() * 6.28, v = 0.25 + Math.random() * 0.75; d.x = Math.cos(a) * 0.3 * flow; d.z = Math.sin(a) * 0.3 * flow; d.y = -2.15;
          d.vx = Math.cos(a) * v * (0.2 + flow); d.vz = Math.sin(a) * v; d.vy = -1.5 * flow; d.s = 0.022 + Math.random() * 0.055; d.wait = Math.random() * (0.5 + (1 - flow) * 5);
        }
      } else { d.vy -= 11 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; }
      M.makeScale(d.s, d.s * (1 + Math.min(0.8, Math.abs(d.vy) * 0.07)), d.s).setPosition(d.x, d.y, d.z); drops.setMatrixAt(i, M);
    }
    drops.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(frame);
  const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }); io.observe(canvas);

  return {
    turn(d: number) { auto = false; target = Math.min(TURN, Math.max(0, target + d)); },
    close(instant = false) { if (instant) { target = angle = TURN; } else auto = true; },
    open() { auto = false; target = 0; },
    look(x: number, y: number) { tx = x; ty = y; },
    destroy() {
      if (!alive) return; alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); env.dispose(); pmrem.dispose();
      scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } }); renderer.dispose();
    },
  };
}
export type Valve = ReturnType<typeof createValve>;
