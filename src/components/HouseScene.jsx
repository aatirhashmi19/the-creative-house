
import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { rooms } from '../data';

const C = {
  cream: '#eee4d1', beige: '#d9c7a8', wood: '#79563e', woodLight: '#a77a58',
  forest: '#315b45', forestDark: '#203d30', terracotta: '#bd684a', brass: '#c7a56a',
  glass: '#b7d0c2', paper: '#f5eddf', charcoal: '#35372f'
};

function Box({ position, size, color, ...props }) {
  return <mesh position={position} castShadow receiveShadow {...props}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={0.78} />
  </mesh>;
}

function Plant({ position, scale = 1 }) {
  return <group position={position} scale={scale}>
    <mesh position={[0,.16,0]} castShadow>
      <cylinderGeometry args={[.17,.2,.32,18]} />
      <meshStandardMaterial color={C.terracotta} roughness={.9}/>
    </mesh>
    <mesh position={[0,.48,0]} castShadow>
      <icosahedronGeometry args={[.28,1]} />
      <meshStandardMaterial color={C.forest} roughness={.9}/>
    </mesh>
    <mesh position={[-.12,.57,.02]} scale={[.65,.8,.65]} castShadow>
      <icosahedronGeometry args={[.2,1]}/>
      <meshStandardMaterial color="#54775a"/>
    </mesh>
    <mesh position={[.13,.62,-.02]} scale={[.6,.75,.6]} castShadow>
      <icosahedronGeometry args={[.19,1]}/>
      <meshStandardMaterial color="#78906a"/>
    </mesh>
  </group>;
}

function WallArt({ position, color, width=.48, height=.62 }) {
  return <group position={position}>
    <Box position={[0,0,0]} size={[width+.09,height+.09,.055]} color={C.wood}/>
    <Box position={[0,0,.034]} size={[width,height,.018]} color={C.paper}/>
    <Box position={[0,.04,.047]} size={[width*.72,height*.48,.012]} color={color}/>
    <Box position={[0,-height*.29,.049]} size={[width*.48,.025,.012]} color={C.terracotta}/>
  </group>;
}

function Desk({ position, screen = C.forest }) {
  return <group position={position}>
    <Box position={[0,.48,0]} size={[1.08,.11,.52]} color={C.woodLight}/>
    {[-.43,.43].map(x =>
      <Box key={x} position={[x,.23,0]} size={[.08,.42,.42]} color={C.wood}/>
    )}
    <Box position={[0,.91,-.17]} size={[.62,.43,.055]} color={C.charcoal}/>
    <Box position={[0,.91,-.135]} size={[.53,.33,.012]} color={screen}/>
    <Box position={[0,.68,.04]} size={[.4,.025,.22]} color={C.paper}/>
    <Box position={[.36,.56,.12]} size={[.13,.045,.12]} color={C.brass}/>
  </group>;
}

function Chair({ position }) {
  return <group position={position}>
    <Box position={[0,.35,0]} size={[.42,.09,.4]} color={C.terracotta}/>
    <Box position={[0,.63,-.16]} size={[.42,.48,.08]} color={C.terracotta}/>
    {[-.15,.15].map(x =>
      <Box key={x} position={[x,.16,0]} size={[.055,.32,.055]} color={C.wood}/>
    )}
  </group>;
}

function Room({ room, active, onSelect }) {
  const [w,d] = room.size;
  const select = (e) => {
    e.stopPropagation();
    onSelect(room);
  };
  const isNarrow = room.id === 'about';

  return <group position={room.position}>
    <Box position={[0,-.03,0]} size={[w,.18,d]} color={C.wood}/>
    <Box position={[0,.075,0]} size={[w-.08,.07,d-.08]} color={room.color}/>

    <Box position={[0,.94,-d/2+.055]} size={[w,1.72,.11]} color={room.accent}/>
    <Box position={[-w/2+.055,.94,0]} size={[.11,1.72,d]} color={room.accent}/>
    {isNarrow &&
      <Box position={[w/2-.055,.94,0]} size={[.11,1.72,d]} color={room.accent}/>
    }

    <Box position={[0,1.82,-d/2+.055]} size={[w+.04,.09,.15]} color={C.wood}/>
    <Box position={[-w/2+.055,.17,0]} size={[.14,.13,d]} color={C.woodLight}/>
    <Box position={[0,.17,-d/2+.055]} size={[w,.13,.14]} color={C.woodLight}/>

    <Box position={[0,1.45,-d/2+.12]} size={[w*.76,.025,.025]} color={C.brass}/>
    <WallArt position={[-w*.22,1.08,-d/2+.13]} color={room.id==='posters'?C.terracotta:C.forest} width={.42}/>
    <WallArt position={[w*.22,1.08,-d/2+.13]} color={room.id==='packaging'?C.forest:C.terracotta} width={.42}/>

    {room.id==='digital' && <>
      <Desk position={[.12,.12,-.34]} screen="#6f8c76"/>
      <Chair position={[.12,.12,.43]}/>
      <Plant position={[-.78,.12,.53]} scale={.85}/>
      <Box position={[-.73,.25,-.35]} size={[.35,.3,.3]} color={C.paper}/>
    </>}

    {room.id==='posters' && <>
      <Box position={[0,.32,.36]} size={[1.42,.09,.42]} color={C.wood}/>
      {[-.48,0,.48].map((x,i) =>
        <group key={i} position={[x,.53,.34]}>
          <Box position={[0,.16,0]} size={[.31,.34,.035]} color={C.paper}/>
          <Box position={[0,.16,.022]} size={[.23,.25,.012]} color={[C.terracotta,C.forest,'#d2a96d'][i]}/>
        </group>
      )}
      <Plant position={[-.82,.12,-.35]} scale={.8}/>
    </>}

    {room.id==='content' && <>
      <Desk position={[0,.12,-.36]} screen="#a64e3c"/>
      <Chair position={[0,.12,.42]}/>
      <Box position={[-.76,.42,-.1]} size={[.36,.55,.3]} color={C.woodLight}/>
      <Box position={[-.76,.72,-.1]} size={[.32,.035,.26]} color={C.brass}/>
    </>}

    {room.id==='packaging' && <>
      <Box position={[-.38,.38,-.18]} size={[.58,.55,.48]} color={C.paper}/>
      <Box position={[-.38,.4,.07]} size={[.48,.35,.025]} color={C.forest}/>
      <Box position={[.38,.3,.2]} size={[.58,.32,.48]} color={C.terracotta}/>
      <Box position={[.38,.49,.2]} size={[.45,.055,.38]} color={C.brass}/>
      <Plant position={[.82,.12,-.48]} scale={.75}/>
    </>}

    {room.id==='about' && <>
      <Desk position={[0,.12,-.65]} screen={C.forest}/>
      <Chair position={[0,.12,.25]}/>
      <Plant position={[.58,.12,.92]} scale={.9}/>
      <Box position={[-.55,.34,.52]} size={[.34,.5,.28]} color={C.woodLight}/>
    </>}

    {room.id==='movie-music' && <>
      <Box position={[0,.32,.34]} size={[1.35,.09,.4]} color={C.wood}/>
      {[-.48,0,.48].map((x,i) =>
        <group key={i} position={[x,.55,.32]}>
          <Box position={[0,.19,0]} size={[.32,.42,.035]} color={C.paper}/>
          <Box position={[0,.19,.022]} size={[.25,.34,.012]} color={[C.charcoal,C.terracotta,C.forest][i]}/>
        </group>
      )}
      <Box position={[-.68,.3,-.4]} size={[.28,.42,.28]} color={C.woodLight}/>
      <Plant position={[.78,.12,-.4]} scale={.72}/>
    </>}

    <mesh position={[0,1.98,0]} onClick={select}>
      <boxGeometry args={[w-.06,.025,d-.06]}/>
      <meshBasicMaterial transparent opacity={0} depthWrite={false} side={THREE.DoubleSide}/>
    </mesh>

    <Html position={[0,2.03,0]} center distanceFactor={8} zIndexRange={[2,0]} style={{pointerEvents:'auto'}}>
      <button
        type="button"
        className={`room-tag room-tag-button ${active?'selected':''}`}
        onClick={select}
        aria-label={`Open ${room.name}`}
      >
        <b>{room.number}</b>
        <span>{room.name}</span>
      </button>
    </Html>

    {active &&
      <mesh position={[0,.13,0]}>
        <boxGeometry args={[w+.1,.035,d+.1]}/>
        <meshBasicMaterial color={C.terracotta} wireframe/>
      </mesh>
    }
  </group>;
}

function CinematicCamera({ selected, controlsRef, transitionRef }) {
  const { camera } = useThree();
  const defaultPosition = useRef(new THREE.Vector3(8.8,8.2,10.5));
  const defaultTarget = useRef(new THREE.Vector3(0,.55,0));
  const destination = useRef({
    position: defaultPosition.current.clone(),
    target: defaultTarget.current.clone()
  });
  const previousSelection = useRef(undefined);

  useEffect(() => {
    if (previousSelection.current === undefined) {
      previousSelection.current = selected?.id ?? null;
      return;
    }

    previousSelection.current = selected?.id ?? null;
    const roomPosition = selected?.position;

    destination.current = roomPosition
      ? {
          position: new THREE.Vector3(roomPosition[0]+4.7,5,roomPosition[2]+6.1),
          target: new THREE.Vector3(roomPosition[0],.72,roomPosition[2])
        }
      : {
          position: defaultPosition.current.clone(),
          target: defaultTarget.current.clone()
        };

    transitionRef.current = true;
  }, [selected,transitionRef]);

  useFrame((_,delta) => {
    if (!transitionRef.current || !controlsRef.current) return;

    const ease = 1-Math.exp(-Math.min(delta,.05)*3.4);
    camera.position.lerp(destination.current.position,ease);
    controlsRef.current.target.lerp(destination.current.target,ease);

    const positionClose = camera.position.distanceToSquared(destination.current.position)<.0016;
    const targetClose = controlsRef.current.target.distanceToSquared(destination.current.target)<.0016;

    if (positionClose && targetClose) {
      camera.position.copy(destination.current.position);
      controlsRef.current.target.copy(destination.current.target);
      transitionRef.current = false;
    }
  });

  return null;
}

function House({ selected, onSelect }) {
  return <group rotation={[0,-.12,0]}>
    {/* Expanded architectural platform */}
    <Box position={[0,-.25,.75]} size={[8.35,.28,7.25]} color={C.wood}/>
    <Box position={[0,-.08,.75]} size={[8.22,.09,7.12]} color={C.cream}/>
    <Box position={[0,-.015,.75]} size={[8.12,.035,7.02]} color={C.brass}/>

    {rooms.map(room =>
      <Room key={room.id} room={room} active={selected?.id===room.id} onSelect={onSelect}/>
    )}

    {/* Original entrance */}
    <Box position={[-.92,.06,2.12]} size={[1.32,.12,.58]} color={C.terracotta}/>
    <Box position={[-.92,-.03,2.45]} size={[1.55,.12,.38]} color={C.woodLight}/>
    <Box position={[-.92,.58,1.84]} size={[.62,1.02,.09]} color={C.forest}/>
    <Box position={[-.72,.58,1.79]} size={[.035,.035,.025]} color={C.brass}/>

    {/* Garden planters */}
    <Plant position={[-3.55,.02,2]} scale={1.05}/>
    <Plant position={[3.65,.02,3.45]} scale={.85}/>

    {/* Front garden detail */}
    <Box position={[-.92,-.005,2.28]} size={[.42,.1,.5]} color={C.cream}/>
    {[-1.55,-.92,-.29].map((x,i) =>
      <mesh key={i} position={[x,-.005,2.78]} receiveShadow>
        <cylinderGeometry args={[.19,.19,.045,6]}/>
        <meshStandardMaterial color={i===1?C.terracotta:C.beige}/>
      </mesh>
    )}

    {/* Exterior lamps */}
    {[-1.8,1.8].map(x =>
      <group key={x} position={[x,.02,2.12]}>
        <Box position={[0,.25,0]} size={[.045,.5,.045]} color={C.wood}/>
        <mesh position={[0,.53,0]}>
          <sphereGeometry args={[.09,12,12]}/>
          <meshStandardMaterial color="#f3d79b" emissive="#e6b96c" emissiveIntensity={.45}/>
        </mesh>
      </group>
    )}
  </group>;
}

export default function HouseScene({ selected, onSelect }) {
  const controlsRef = useRef();
  const transitionRef = useRef(false);
  const stopCameraTransition = () => {
    transitionRef.current = false;
  };

  return <div className={`scene-wrap ${selected?'scene-wrap-focused':''}`}>
    <Canvas
      shadows
      dpr={[1,1.35]}
      camera={{position:[8.8,8.2,10.5],fov:34}}
      gl={{antialias:true,powerPreference:"high-performance",toneMapping:THREE.ACESFilmicToneMapping}}
      performance={{min:0.65}}
    >
      <color attach="background" args={['#eee5d5']}/>
      <fog attach="fog" args={['#eee5d5',15,28]}/>
      <ambientLight intensity={1.15}/>
      <hemisphereLight args={['#fff3df','#63735d',.7]}/>
      <directionalLight
        position={[5,10,7]}
        intensity={2.25}
        castShadow
        shadow-mapSize={[1024,1024]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />
      <Environment preset="apartment"/>
      <House selected={selected} onSelect={onSelect}/>
      <CinematicCamera selected={selected} controlsRef={controlsRef} transitionRef={transitionRef}/>
      <ContactShadows position={[0,-.39,.75]} opacity={.26} scale={17} blur={2.2} far={5} resolution={512} frames={1}/>
      <OrbitControls
        ref={controlsRef}
        makeDefault
        onStart={stopCameraTransition}
        enablePan={false}
        minDistance={7.5}
        maxDistance={18}
        minPolarAngle={.45}
        maxPolarAngle={1.25}
        minAzimuthAngle={-1.05}
        maxAzimuthAngle={1.05}
        enableDamping
        dampingFactor={.12}
        rotateSpeed={.72}
        zoomSpeed={.8}
      />
    </Canvas>
    <div className="scene-hint">DRAG TO ROTATE <span>·</span> SCROLL TO ZOOM</div>
  </div>;
}
