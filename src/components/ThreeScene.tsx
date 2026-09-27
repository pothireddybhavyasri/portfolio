import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function ThreeScene() {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Create abstract nodes representing the "code core"
  const sphere = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const count = 1000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    const colorPrimary = new THREE.Color('#3B82F6');
    const colorSecondary = new THREE.Color('#8B5CF6');
    const colorAccent = new THREE.Color('#60A5FA');
    const colorArray = [colorPrimary, colorSecondary, colorAccent];
    
    for (let i = 0; i < count; i++) {
      // Points on a sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      const r = 2.5 + Math.random() * 0.5; // Radius with slight variation
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      
      positions.set([x, y, z], i * 3);
      
      const randomColor = colorArray[Math.floor(Math.random() * colorArray.length)];
      colors.set([randomColor.r, randomColor.g, randomColor.b], i * 3);
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, []);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
      pointsRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.5}
      floatIntensity={0.5}
    >
      <Points ref={pointsRef} geometry={sphere}>
        <PointMaterial
          transparent
          vertexColors
          size={0.03}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      
      {/* Inner core */}
      <mesh>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshBasicMaterial 
          color="#3B82F6" 
          wireframe 
          transparent 
          opacity={0.15} 
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.5, 0]} />
        <meshBasicMaterial 
          color="#8B5CF6" 
          wireframe 
          transparent 
          opacity={0.05} 
        />
      </mesh>
    </Float>
  );
}
