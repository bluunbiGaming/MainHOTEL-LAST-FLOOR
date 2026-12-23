import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const host=document.getElementById('scene'),isTouchDevice=(navigator.maxTouchPoints||0)>1||matchMedia('(max-width:760px)').matches;
const scene=new THREE.Scene();scene.background=new THREE.Color(0xf4f6f8);
const camera=new THREE.PerspectiveCamera(68,innerWidth/innerHeight,.1,220);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,isTouchDevice?1.35:1.8));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xffffff,0xc8c8c8,1.15));const keyLight=new THREE.DirectionalLight(0xffffff,1.35);keyLight.position.set(-18,30,12);keyLight.castShadow=true;keyLight.shadow.mapSize.set(isTouchDevice?1024:2048,isTouchDevice?1024:2048);keyLight.shadow.camera.left=-48;keyLight.shadow.camera.right=48;keyLight.shadow.camera.top=48;keyLight.shadow.camera.bottom=-48;keyLight.shadow.bias=-.00015;keyLight.shadow.normalBias=.02;scene.add(keyLight);const fill=new THREE.DirectionalLight(0xffffff,.35);fill.position.set(14,12,-20);scene.add(fill);
const roomMat=new THREE.MeshStandardMaterial({color:0xf4f4f4,roughness:.94});const floorMat=new THREE.MeshStandardMaterial({color:0xe7ebef,roughness:1});const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),floorMat);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);const wallMat=new THREE.MeshStandardMaterial({color:0xf4f4f4,roughness:1,side:THREE.DoubleSide});function wall(w,h,x,y,z,ry=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),wallMat);m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;scene.add(m)}wall(100,18,0,9,-50);wall(100,18,0,9,50,Math.PI);wall(100,18,-50,9,0,Math.PI/2);wall(100,18,50,9,0,-Math.PI/2);const ceiling=new THREE.Mesh(new THREE.PlaneGeometry(100,100),roomMat);ceiling.rotation.x=Math.PI/2;ceiling.position.y=18;scene.add(ceiling);
const characterDetailSegments=isTouchDevice?14:20;
function makePerson(){
  const g=new THREE.Group();
  const characterDetailSegments=isTouchDevice?14:20;
  const mat=(color,roughness=.85,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
  const skin=mat(0x87543a),skinLight=mat(0xa66b4d),shirt=mat(0x8d292b),pants=mat(0x20252b),shoe=mat(0x111316),cap=mat(0x101316),capText=mat(0xe6e5df),gold=mat(0xf2c21c,.55),glass=mat(0x111820,.35,.25),white=mat(0xd8e2e8,.25),hair=mat(0x171311),beard=mat(0x211814);
  function part(geo,material,x,y,z,rz=0){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.rotation.z=rz;m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
  // Hip pivots let the legs swing naturally while walking.
  const leftLeg=new THREE.Group();leftLeg.position.set(-.13,.79,0);g.add(leftLeg);
  const rightLeg=new THREE.Group();rightLeg.position.set(.13,.79,0);g.add(rightLeg);
  const legGeo=new THREE.CylinderGeometry(.105,.13,.63,characterDetailSegments);
  const leftLegMesh=new THREE.Mesh(legGeo,pants);leftLegMesh.position.y=-.30;leftLeg.add(leftLegMesh);
  const rightLegMesh=new THREE.Mesh(legGeo,pants);rightLegMesh.position.y=-.30;rightLeg.add(rightLegMesh);
  const leftShoe=new THREE.Mesh(new THREE.BoxGeometry(.23,.16,.39),shoe);leftShoe.position.set(0,-.65,-.075);leftLeg.add(leftShoe);
  const rightShoe=new THREE.Mesh(new THREE.BoxGeometry(.23,.16,.39),shoe);rightShoe.position.set(0,-.65,-.075);rightLeg.add(rightShoe);
  [leftLegMesh,rightLegMesh,leftShoe,rightShoe].forEach(m=>{m.castShadow=true;m.receiveShadow=true});
  // Red graphic tee and shoulders
  part(new THREE.CapsuleGeometry(.34,.48,6,characterDetailSegments),shirt,0,1.13,0);
  part(new THREE.SphereGeometry(.19,characterDetailSegments,Math.max(10,Math.round(characterDetailSegments*.7))),shirt,-.39,1.42,0);
  part(new THREE.SphereGeometry(.19,characterDetailSegments,Math.max(10,Math.round(characterDetailSegments*.7))),shirt,.39,1.42,0);
  // Shoulder pivots swing opposite the legs for a relaxed human walk.
  const leftArm=new THREE.Group();leftArm.position.set(-.39,1.42,0);g.add(leftArm);
  const rightArm=new THREE.Group();rightArm.position.set(.39,1.42,0);g.add(rightArm);
  function armPart(parent,geo,material,x,y,z){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
  armPart(leftArm,new THREE.CylinderGeometry(.105,.12,.52,characterDetailSegments),shirt,-.07,-.26,0);
  armPart(rightArm,new THREE.CylinderGeometry(.105,.12,.52,characterDetailSegments),shirt,.07,-.26,0);
  armPart(leftArm,new THREE.CylinderGeometry(.075,.08,.39,characterDetailSegments),skin,-.12,-.69,-.015);
  armPart(rightArm,new THREE.CylinderGeometry(.075,.08,.39,characterDetailSegments),skin,.12,-.69,-.015);
  armPart(leftArm,new THREE.SphereGeometry(.09,characterDetailSegments,Math.max(10,Math.round(characterDetailSegments*.7))),skin,-.13,-.88,-.02);
  armPart(rightArm,new THREE.SphereGeometry(.09,characterDetailSegments,Math.max(10,Math.round(characterDetailSegments*.7))),skin,.13,-.88,-.02);
  // Large yellow circular shirt emblem
  const emblemOuter=part(new THREE.CylinderGeometry(.205,.205,.035,32),gold,0,1.17,-.302);emblemOuter.rotation.x=Math.PI/2;
  const emblemInner=part(new THREE.CylinderGeometry(.155,.155,.04,32),mat(0xe8b71b,.65),0,1.17,-.329);emblemInner.rotation.x=Math.PI/2;
  // Neck and head
  part(new THREE.CylinderGeometry(.105,.12,.19,characterDetailSegments),skin,0,1.61,0);
  part(new THREE.SphereGeometry(.235,20,16),skin,0,1.88,-.015);
  // Ears
  part(new THREE.SphereGeometry(.055,characterDetailSegments,Math.max(10,Math.round(characterDetailSegments*.7))),skinLight,-.235,1.88,-.015);
  part(new THREE.SphereGeometry(.055,characterDetailSegments,Math.max(10,Math.round(characterDetailSegments*.7))),skinLight,.235,1.88,-.015);
  // Hair at sides/back and short locs
  part(new THREE.SphereGeometry(.24,characterDetailSegments,Math.max(10,Math.round(characterDetailSegments*.7))),hair,0,2.02,.055);
  for(let i=0;i<5;i++){
    const x=-.2+i*.1;
    part(new THREE.CylinderGeometry(.025,.03,.22,characterDetailSegments),hair,x,1.87,.18,(i-2)*.08);
  }
  for(let i=0;i<5;i++){
    const x=-.22+i*.11;
    const loc=part(new THREE.CylinderGeometry(.022,.027,.2,characterDetailSegments),hair,x,1.83,.19,(i-2)*.08);
    loc.rotation.x=-.25;
  }
  // Face: brows, eyes, nose, moustache and goatee
  part(new THREE.BoxGeometry(.105,.025,.025),beard,-.095,1.96,-.222,-.06);
  part(new THREE.BoxGeometry(.105,.025,.025),beard,.095,1.96,-.222,.06);
  part(new THREE.SphereGeometry(.027,characterDetailSegments,Math.max(10,Math.round(characterDetailSegments*.7))),beard,-.09,1.91,-.231);
  part(new THREE.SphereGeometry(.027,characterDetailSegments,Math.max(10,Math.round(characterDetailSegments*.7))),beard,.09,1.91,-.231);
  part(new THREE.BoxGeometry(.055,.11,.045),skinLight,0,1.84,-.24);
  part(new THREE.BoxGeometry(.16,.045,.045),beard,0,1.78,-.235);
  part(new THREE.ConeGeometry(.07,.16,8),beard,0,1.69,-.19);
  // Glasses: two dark rims, bridge and pale lenses
  for(const x of [-.105,.105]){
    part(new THREE.BoxGeometry(.16,.105,.025),glass,x,1.91,-.245);
    part(new THREE.BoxGeometry(.125,.075,.018),white,x,1.91,-.263);
    part(new THREE.BoxGeometry(.13,.012,.018),capText,x,1.91,-.276);
  }
  part(new THREE.BoxGeometry(.055,.018,.025),glass,0,1.92,-.255);
  part(new THREE.BoxGeometry(.12,.018,.025),glass,-.255,1.93,-.22);
  part(new THREE.BoxGeometry(.12,.018,.025),glass,.255,1.93,-.22);
  // Black baseball cap, crown, curved brim and front lettering
  part(new THREE.SphereGeometry(.255,20,12,0,Math.PI*2,0,Math.PI*.52),cap,0,2.12,.015);
  part(new THREE.BoxGeometry(.49,.045,.31),cap,0,2.08,-.09);
  part(new THREE.BoxGeometry(.25,.045,.012),capText,0,2.16,-.242);
  // small light lettering mark to evoke the Hartford cap
  part(new THREE.BoxGeometry(.17,.018,.012),capText,0,2.18,-.249);
  // Solid, game-scale weapon silhouettes replace the old hologram-like props.
  const combatWeapon=new THREE.Group();
  const akMetal=mat(0x252a2e,.34,.82),akSteel=mat(0x657078,.28,.86),akWood=mat(0x704526,.78,.08),akBlack=mat(0x101418,.36,.35);
  const akPart=(geo,material,x,y,z)=>{const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;combatWeapon.add(m);return m};
  akPart(new THREE.BoxGeometry(.2,.17,.82),akMetal,0,0,0);akPart(new THREE.BoxGeometry(.19,.12,.38),akWood,0,.015,-.52);akPart(new THREE.BoxGeometry(.2,.12,.34),akWood,0,.015,.57);akPart(new THREE.BoxGeometry(.13,.08,.52),akSteel,0,.115,-.05);
  const akBarrel=akPart(new THREE.CylinderGeometry(.035,.035,.5,10),akBlack,0,.015,-.82);akBarrel.rotation.x=Math.PI/2;
  const akMag=akPart(new THREE.BoxGeometry(.14,.34,.2),akMetal,0,-.23,.08);akMag.rotation.x=-.16;akMag.rotation.z=.08;akPart(new THREE.BoxGeometry(.12,.25,.14),akWood,0,-.17,.34);akPart(new THREE.BoxGeometry(.1,.07,.16),akSteel,0,.16,-.42);
  const makeCombatGun=(type,scale=1)=>{
    const gun=new THREE.Group(),dark=mat(0x20262b,.38,.76),steel=mat(0x727d84,.3,.84),black=mat(0x11161b,.35,.42),polymer=mat(0x252a2d,.72,.05);
    const add=(geo,material,x,y,z)=>{const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;gun.add(m);return m};
    if(type==='glock19'){
      add(new THREE.BoxGeometry(.17,.15,.43),dark,0,.045,0);add(new THREE.BoxGeometry(.175,.055,.4),steel,0,.135,-.015);add(new THREE.BoxGeometry(.13,.28,.15),polymer,0,-.15,.105);add(new THREE.BoxGeometry(.11,.12,.055),black,0,-.3,.105);add(new THREE.BoxGeometry(.07,.055,.18),black,0,.02,-.285);add(new THREE.BoxGeometry(.045,.025,.06),steel,0,.18,-.04);add(new THREE.BoxGeometry(.07,.025,.055),black,0,.18,.13);
      const trigger=add(new THREE.TorusGeometry(.055,.012,5,12,Math.PI),steel,0,-.08,-.02);trigger.rotation.x=Math.PI/2;
    }else{
      add(new THREE.BoxGeometry(.22,.2,.66),dark,0,.015,0);add(new THREE.BoxGeometry(.18,.12,.3),steel,0,.13,-.035);add(new THREE.BoxGeometry(.12,.25,.15),polymer,0,-.2,.12);add(new THREE.BoxGeometry(.1,.28,.12),black,0,-.23,-.08);
      const barrel=add(new THREE.CylinderGeometry(.045,.045,.34,10),black,0,.02,-.49);barrel.rotation.x=Math.PI/2;add(new THREE.BoxGeometry(.24,.07,.22),dark,0,.15,.2);add(new THREE.BoxGeometry(.1,.06,.11),steel,0,.16,-.23);
    }
    gun.scale.setScalar(scale);return gun;
  };
  const pistol=makeCombatGun('glock19',.9),assaultRifle=combatWeapon,machineGun=makeCombatGun('mac10',1);
  const knife=new THREE.Group();const knifeBlade=new THREE.Mesh(new THREE.BoxGeometry(.075,.045,.48),mat(0xb9c8d2,.22,.85));knifeBlade.position.set(0,.035,-.22);knife.add(knifeBlade);const knifeHandle=new THREE.Mesh(new THREE.BoxGeometry(.09,.075,.2),mat(0x20252b,.72,.1));knifeHandle.position.set(0,-.015,.1);knife.add(knifeHandle);knifeBlade.castShadow=knifeHandle.castShadow=true;
  g.userData={mascot:true,leftLeg,rightLeg,leftArm,rightArm,walkPhase:0,combatWeapon,combatGuns:{pistol,assaultRifle,machineGun,knife}};
  for(const gun of [pistol,assaultRifle,machineGun,knife]){gun.visible=false;g.add(gun)}
  return g;
}
const player=makePerson();player.position.set(0,.12,4.5);scene.add(player);
let yaw=0,moveX=0,moveY=0,cameraMoveX=0,cameraMoveY=0,cameraPitch=0;const dodgeVelocity=new THREE.Vector3();let dodgeCooldownUntil=0,dodgeDuration=.38,windLife=0;
const cameraOffsetScratch=new THREE.Vector3(),desiredCameraScratch=new THREE.Vector3(),cameraLookScratch=new THREE.Vector3(),forwardScratch=new THREE.Vector3(),rightScratch=new THREE.Vector3(),moveScratch=new THREE.Vector3();let walkClock=0,previous=performance.now();const keys=new Set();
window.addEventListener('keydown',e=>{keys.add(e.code);if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(e.code==='KeyQ')dodge(-1);if(e.code==='KeyC')dodge(1)});window.addEventListener('keyup',e=>keys.delete(e.code));
const windGroup=new THREE.Group();scene.add(windGroup);for(let i=0;i<7;i++){const mat=new THREE.MeshBasicMaterial({color:0x9bdfff,transparent:true,opacity:.72,side:THREE.DoubleSide,depthWrite:false});const ring=new THREE.Mesh(new THREE.TorusGeometry(.42+i*.09,.018,5,32),mat);ring.rotation.x=Math.PI/2;ring.position.y=.25+i*.13;windGroup.add(ring)}windGroup.visible=false;
function dodge(side){if(performance.now()<dodgeCooldownUntil)return;rightScratch.set(Math.cos(yaw),0,Math.sin(yaw));dodgeVelocity.copy(rightScratch).multiplyScalar(side*19);dodgeCooldownUntil=performance.now()+620;windGroup.position.copy(player.position);windGroup.rotation.y=yaw;windGroup.scale.setScalar(1);windGroup.visible=true;windLife=.32}
const rightScratch=new THREE.Vector3();
const stickArea=document.getElementById('stickArea'),stick=document.getElementById('stick');let stickPointer=null;
function setStick(e){const r=stickArea.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const max=39,len=Math.hypot(dx,dy)||1;if(len>max){dx=dx/len*max;dy=dy/len*max}stick.style.transform='translate('+dx+'px,'+dy+'px)';moveX=dx/max;moveY=dy/max}
stickArea.addEventListener('pointerdown',e=>{if(stickPointer!==null)return;e.preventDefault();e.stopPropagation();stickPointer=e.pointerId;try{stickArea.setPointerCapture(e.pointerId)}catch(_){}setStick(e)});stickArea.addEventListener('pointermove',e=>{if(e.pointerId===stickPointer){e.preventDefault();setStick(e)}});function resetStick(e){if(e&&e.pointerId!==undefined&&e.pointerId!==stickPointer)return;stickPointer=null;moveX=0;moveY=0;stick.style.transform='translate(0,0)'}['pointerup','pointercancel','lostpointercapture'].forEach(ev=>stickArea.addEventListener(ev,resetStick));
const cameraStickArea=document.getElementById('cameraStickArea'),cameraStick=document.getElementById('cameraStick');let cameraStickPointer=null;
function setCameraStick(e){const r=cameraStickArea.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const max=39,len=Math.hypot(dx,dy)||1;if(len>max){dx=dx/len*max;dy=dy/len*max}cameraStick.style.transform='translate('+dx+'px,'+dy+'px)';cameraMoveX=dx/max;cameraMoveY=dy/max}
cameraStickArea.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();cameraStickPointer=e.pointerId;try{cameraStickArea.setPointerCapture(e.pointerId)}catch(_){}setCameraStick(e)});cameraStickArea.addEventListener('pointermove',e=>{if(e.pointerId===cameraStickPointer){e.preventDefault();setCameraStick(e)}});function resetCameraStick(){cameraStickPointer=null;cameraMoveX=0;cameraMoveY=0;cameraStick.style.transform='translate(0,0)'}['pointerup','pointercancel','lostpointercapture'].forEach(ev=>cameraStickArea.addEventListener(ev,resetCameraStick));
document.getElementById('dodgeLeft').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();dodge(-1)});document.getElementById('dodgeRight').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();dodge(1)});
let lookPointer=null,lastLookX=0,lastLookY=0;renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX<innerWidth*.35)return;lookPointer=e.pointerId;lastLookX=e.clientX;lastLookY=e.clientY;try{renderer.domElement.setPointerCapture(e.pointerId)}catch(_){}});renderer.domElement.addEventListener('pointermove',e=>{if(e.pointerId!==lookPointer)return;const dx=e.clientX-lastLookX,dy=e.clientY-lastLookY;lastLookX=e.clientX;lastLookY=e.clientY;yaw-=dx*.005;cameraPitch=THREE.MathUtils.clamp(cameraPitch+dy*.003,-.32,.62)});function endLook(e){if(e.pointerId===lookPointer)lookPointer=null}['pointerup','pointercancel','lostpointercapture'].forEach(ev=>renderer.domElement.addEventListener(ev,endLook));
function smoothAngle(current,target,amount){let d=(target-current+Math.PI*3)%(Math.PI*2)-Math.PI;return current+d*amount}
function update(dt){const keyX=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0),keyY=(keys.has('KeyS')||keys.has('ArrowDown')?1:0)-(keys.has('KeyW')||keys.has('ArrowUp')?1:0);let mx=moveX+(keyX||0),my=moveY+(keyY||0);const inputLen=Math.hypot(mx,my);if(inputLen>1){mx/=inputLen;my/=inputLen}yaw-=cameraMoveX*dt*2.15;cameraPitch=THREE.MathUtils.clamp(cameraPitch+cameraMoveY*dt*1.45,-.32,.62);forwardScratch.set(-Math.sin(yaw),0,-Math.cos(yaw));rightScratch.set(Math.cos(yaw),0,-Math.sin(yaw));moveScratch.copy(forwardScratch).multiplyScalar(-my).addScaledVector(rightScratch,mx);const amount=Math.min(1,moveScratch.length());if(moveScratch.lengthSq()>1)moveScratch.normalize();player.position.addScaledVector(moveScratch,3.2*dt);if(dodgeVelocity.lengthSq()>.01){player.position.addScaledVector(dodgeVelocity,dt);dodgeVelocity.multiplyScalar(Math.exp(-dt*8.2))}else dodgeVelocity.set(0,0,0);player.position.x=THREE.MathUtils.clamp(player.position.x,-47,47);player.position.z=THREE.MathUtils.clamp(player.position.z,-47,47);if(amount>.12){player.rotation.y=smoothAngle(player.rotation.y,Math.atan2(-moveScratch.x,-moveScratch.z),1-Math.exp(-dt*12));walkClock+=dt*(7+amount*5)}else walkClock+=dt*1.5;const rig=player.userData,stride=amount>.12?Math.sin(walkClock)*.62:Math.sin(walkClock)*.035;rig.leftLeg.rotation.x=stride;rig.rightLeg.rotation.x=-stride;rig.leftArm.rotation.x=-stride*.62;rig.rightArm.rotation.x=stride*.62;if(windLife>0){windLife-=dt;windGroup.position.copy(player.position);windGroup.rotation.y=yaw;windGroup.scale.setScalar(1+(1-windLife/.32)*.7);for(const ring of windGroup.children)ring.material.opacity=Math.max(0,windLife/.32)*.7;windGroup.visible=windLife>0}else windGroup.visible=false;cameraOffsetScratch.set(Math.sin(yaw)*5,3.2+cameraPitch*2,Math.cos(yaw)*5.5);const desired=desiredCameraScratch.copy(player.position).add(cameraOffsetScratch);camera.position.lerp(desired,1-Math.exp(-dt*8.5));cameraLookScratch.set(-Math.sin(yaw)*2,1.35+cameraPitch*2.2,-Math.cos(yaw)*2).add(player.position);camera.lookAt(cameraLookScratch)}
function frame(now){requestAnimationFrame(frame);const dt=Math.min(Math.max((now-previous)/1000,0),.033);previous=now;update(dt);renderer.render(scene,camera)}camera.position.set(0,2.75,9.4);camera.lookAt(0,1.15,4.5);requestAnimationFrame(frame);window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,isTouchDevice?1.35:1.8))});
