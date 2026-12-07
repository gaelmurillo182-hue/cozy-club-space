import * as THREE from "three";

type Events = { onReady:()=>void; onHit:()=>void; onRest:()=>void; onError:()=>void };

export function createWorld(host: HTMLElement, logo: string, events: Events) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#101210");
  scene.fog = new THREE.Fog("#101210", 10, 25);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  host.appendChild(renderer.domElement);
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 60);
  const look = new THREE.Vector3(0, 1.1, 0);
  camera.position.set(6.6, 4.7, 7.7);
  camera.lookAt(look);
  scene.add(new THREE.HemisphereLight(0xf5f8ff,0x353b25,2.1));
  const key = new THREE.DirectionalLight(0xffffff,3.2); key.position.set(4,8,4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xd4ff00,2.3); rim.position.set(-5,3,-4); scene.add(rim);

  const mats = {
    table: new THREE.MeshStandardMaterial({color:0x263933,roughness:.72,metalness:.08}),
    edge: new THREE.MeshStandardMaterial({color:0x111611,roughness:.38,metalness:.6}),
    line: new THREE.MeshBasicMaterial({color:0xe4e9db}),
    lime: new THREE.MeshBasicMaterial({color:0xd4ff00}),
    net: new THREE.MeshStandardMaterial({color:0x202720,roughness:.9}),
    rubber: new THREE.MeshStandardMaterial({color:0xd4ff00,roughness:.83}),
    wood: new THREE.MeshStandardMaterial({color:0xbca17d,roughness:.8}),
    ball: new THREE.MeshStandardMaterial({color:0xffffff,roughness:.44}),
    floor: new THREE.MeshStandardMaterial({color:0x151815,roughness:1}),
  };
  const box = (w:number,h:number,d:number,x:number,y:number,z:number,mat,parent=scene) => {
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
    mesh.position.set(x,y,z); parent.add(mesh); return mesh;
  };
  box(23,.12,23,0,-.08,0,mats.floor);
  const grid=new THREE.GridHelper(22,22,0x343d25,0x252b21); grid.position.y=.001; scene.add(grid);
  // 2.74m x 1.525m proportions, scaled up for the hero.
  box(2.84,.14,5.08,0,1.18,0,mats.edge);
  box(2.8,.07,5,0,1.285,0,mats.table);
  for(const x of [-1.365,1.365]) box(.035,.008,4.95,x,1.325,0,mats.line);
  for(const z of [-2.46,2.46]) box(2.76,.008,.035,0,1.325,z,mats.line);
  box(.015,.008,4.95,0,1.325,0,mats.line);
  for(const x of [-1.1,1.1]) for(const z of [-1.9,1.9]) {
    const leg=box(.13,1.12,.13,x,.57,z,mats.edge);
    leg.rotation.z=x*.07;
    box(.32,.08,.23,x,.06,z,mats.lime);
  }
  for(const z of [-1.9,1.9]) box(2.14,.11,.13,0,.4,z,mats.edge);
  for(const x of [-1.47,1.47]) box(.075,.43,.075,x,1.52,0,mats.lime);
  for(let i=0;i<=30;i++) box(.012,.35,.012,-1.45+i*2.9/30,1.51,0,mats.net);
  for(let i=0;i<=7;i++) box(2.9,.012,.014,0,1.34+i*.05,0,mats.net);
  box(2.95,.027,.04,0,1.705,0,mats.line);
  // Real club logo on a solid, illuminated sign, rather than a copied third-party logo.
  const sign=new THREE.Group(); scene.add(sign); sign.position.set(-1.6,2.12,-2.65);
  sign.rotation.y=.35;
  box(2.45,1.12,.13,0,0,0,mats.edge,sign);
  const texture=new THREE.TextureLoader().load(logo,()=>{ if(!disposed) render(); });
  texture.colorSpace=THREE.SRGBColorSpace;
  const brandMat=new THREE.MeshBasicMaterial({map:texture,transparent:true});
  const brand=new THREE.Mesh(new THREE.PlaneGeometry(2.25,1.02),brandMat);
  brand.position.z=.071; sign.add(brand);
  box(2.5,.035,.15,0,-.57,0,mats.lime,sign);
  // Paddle: circular rubber face and wood handle.
  const paddle=new THREE.Group(); scene.add(paddle);
  const face=new THREE.Mesh(new THREE.CylinderGeometry(.37,.37,.075,48),mats.rubber);
  face.rotation.x=Math.PI/2; paddle.add(face);
  box(.15,.43,.09,0,-.48,0,mats.wood,paddle);
  paddle.position.set(.9,1.75,2.05); paddle.rotation.set(-.37,-.35,-.32);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.115,24,16),mats.ball);scene.add(ball);
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(.15,24),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.36,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;shadow.position.y=1.332;scene.add(shadow);
  const start=new THREE.Vector3(.65,1.95,1.78);
  const v=new THREE.Vector3();
  const raycaster=new THREE.Raycaster();
  let active=false,disposed=false,frame=0,last=0,elapsed=0,visible=true;
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  const render=()=>{if(!disposed)renderer.render(scene,camera);};
  function resetBall(){ball.position.copy(start);shadow.position.x=start.x;shadow.position.z=start.z;paddle.rotation.z=-.32;active=false;elapsed=0;render();}
  function stop(){active=false;cancelAnimationFrame(frame);frame=0;resetBall();events.onRest();}
  function step(now:number){
    frame=0;if(!active||disposed||!visible||document.hidden)return;
    const dt=Math.min(.025,Math.max(0,(now-last)/1000));last=now;elapsed+=dt;
    v.y-=9.8*dt;ball.position.addScaledVector(v,dt);
    if(ball.position.y<1.445&&v.y<0&&Math.abs(ball.position.x)<1.36&&Math.abs(ball.position.z)<2.45){ball.position.y=1.445;v.y=-v.y*.79;}
    if(ball.position.y<.12||Math.abs(ball.position.z)>4.4||elapsed>3.2){stop();return;}
    shadow.position.x=ball.position.x;shadow.position.z=ball.position.z;
    shadow.visible=Math.abs(ball.position.x)<1.4&&Math.abs(ball.position.z)<2.5;
    paddle.rotation.z=-.32-Math.max(0,1-elapsed*3)*.65;
    render();frame=requestAnimationFrame(step);
  }
  function hit(){
    if(active||disposed)return;
    events.onHit();
    if(motion.matches){ball.position.set(-.35,1.65,-1.45);render();events.onRest();return;}
    resetBall();shadow.visible=true;
    v.set(-.58,2.5,-4.65);active=true;last=performance.now();frame=requestAnimationFrame(step);
  }
  function onPointer(e:PointerEvent){
    const bounds=renderer.domElement.getBoundingClientRect();
    raycaster.setFromCamera(new THREE.Vector2((e.clientX-bounds.left)/bounds.width*2-1,-((e.clientY-bounds.top)/bounds.height*2-1)),camera);
    if(raycaster.intersectObject(ball).length)hit();
  }
  const resize=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.fov=w/h<.85?49:38;camera.updateProjectionMatrix();renderer.setSize(w,h,false);render();};
  const ro=new ResizeObserver(resize);ro.observe(host);
  const io=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;if(!visible&&active)stop();});io.observe(host);
  const hidden=()=>{if(document.hidden&&active)stop();};
  const lost=(e:Event)=>{e.preventDefault();stop();events.onError();};
  renderer.domElement.addEventListener("pointerdown",onPointer);
  renderer.domElement.addEventListener("webglcontextlost",lost);
  document.addEventListener("visibilitychange",hidden);
  resize();resetBall();events.onReady();
  return {hit,reset:()=>{shadow.visible=true;stop();},dispose:()=>{
    disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();document.removeEventListener("visibilitychange",hidden);
    renderer.domElement.removeEventListener("pointerdown",onPointer);renderer.domElement.removeEventListener("webglcontextlost",lost);
    scene.traverse(obj=>{if(obj instanceof THREE.Mesh||obj instanceof THREE.LineSegments){obj.geometry.dispose();const ms=Array.isArray(obj.material)?obj.material:[obj.material];ms.forEach(m=>m.dispose());}});
    texture.dispose();renderer.dispose();renderer.domElement.remove();
  }};
}
