"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Floating geometric mesh component
function FloatingMesh({ 
    position, 
    geometry, 
    speed, 
    rotationSpeed 
}: { 
    position: [number, number, number]; 
    geometry: 'octahedron' | 'icosahedron' | 'torus'; 
    speed: number;
    rotationSpeed: [number, number, number];
}) {
    const meshRef = useRef<THREE.Mesh>(null);
    const initialY = position[1];
    const timeOffset = useMemo(() => Math.random() * Math.PI * 2, []);

    useFrame(({ clock }) => {
        if (!meshRef.current) return;
        const t = clock.getElapsedTime();
        
        // Gentle floating motion
        meshRef.current.position.y = initialY + Math.sin(t * speed + timeOffset) * 0.3;
        
        // Slow rotation
        meshRef.current.rotation.x += rotationSpeed[0];
        meshRef.current.rotation.y += rotationSpeed[1];
        meshRef.current.rotation.z += rotationSpeed[2];
    });

    return (
        <mesh ref={meshRef} position={position}>
            {geometry === 'octahedron' && <octahedronGeometry args={[0.4, 0]} />}
            {geometry === 'icosahedron' && <icosahedronGeometry args={[0.35, 0]} />}
            {geometry === 'torus' && <torusGeometry args={[0.3, 0.1, 16, 32]} />}
            <meshBasicMaterial 
                color="#4f46e5" 
                wireframe 
                transparent 
                opacity={0.15}
            />
        </mesh>
    );
}

// Elegant grid lines
function GridLines() {
    const gridRef = useRef<THREE.Group>(null);

    useFrame(() => {
        if (!gridRef.current) return;
        gridRef.current.rotation.x = -Math.PI / 2.5;
    });

    return (
        <group ref={gridRef} position={[0, -3, -5]}>
            <gridHelper 
                args={[40, 40, '#1e1b4b', '#1e1b4b']} 
            />
        </group>
    );
}

export default function ParticleField() {
    const { mouse, viewport } = useThree();
    const count = 1500;
    const groupRef = useRef<THREE.Group>(null);

    // Generate random positions for particles
    const positions = useMemo(() => {
        const array = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            array[i * 3] = (Math.random() - 0.5) * 25;     // x
            array[i * 3 + 1] = (Math.random() - 0.5) * 25; // y
            array[i * 3 + 2] = (Math.random() - 0.5) * 15; // z
        }
        return array;
    }, []);

    // Generate sizes for varying particle sizes
    const sizes = useMemo(() => {
        const array = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            array[i] = Math.random() * 0.02 + 0.01;
        }
        return array;
    }, []);

    const pointsRef = useRef<THREE.Points>(null);

    useFrame(({ clock }) => {
        if (!pointsRef.current || !groupRef.current) return;

        const t = clock.getElapsedTime();

        // Very slow constant rotation for the entire scene
        groupRef.current.rotation.y = t * 0.02;

        // Subtle mouse parallax effect
        const targetX = (mouse.y * viewport.height) / 80;
        const targetY = (mouse.x * viewport.width) / 80;

        groupRef.current.rotation.x = THREE.MathUtils.lerp(
            groupRef.current.rotation.x, 
            targetX * 0.1, 
            0.02
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
            groupRef.current.rotation.z, 
            targetY * 0.05, 
            0.02
        );
    });

    // Floating shapes data
    const shapes = useMemo(() => [
        { position: [-8, 4, -18] as [number, number, number], geometry: 'octahedron' as const, speed: 0.5, rotationSpeed: [0.002, 0.003, 0.001] as [number, number, number] },
        { position: [10, -2, -16] as [number, number, number], geometry: 'icosahedron' as const, speed: 0.7, rotationSpeed: [0.001, 0.002, 0.002] as [number, number, number] },
        { position: [-6, -4, -20] as [number, number, number], geometry: 'torus' as const, speed: 0.4, rotationSpeed: [0.003, 0.001, 0.002] as [number, number, number] },
        { position: [7, 6, -22] as [number, number, number], geometry: 'octahedron' as const, speed: 0.6, rotationSpeed: [0.002, 0.002, 0.001] as [number, number, number] },
        { position: [-10, -3, -24] as [number, number, number], geometry: 'icosahedron' as const, speed: 0.3, rotationSpeed: [0.001, 0.003, 0.001] as [number, number, number] },
        { position: [5, 5, -15] as [number, number, number], geometry: 'torus' as const, speed: 0.8, rotationSpeed: [0.002, 0.001, 0.003] as [number, number, number] },
    ], []);

    return (
        <group ref={groupRef}>
            {/* Ambient glow */}
            <ambientLight intensity={0.1} />
            
            {/* Subtle point lights for depth */}
            <pointLight position={[-10, 10, -10]} intensity={0.1} color="#6366f1" />
            <pointLight position={[10, -10, -5]} intensity={0.05} color="#8b5cf6" />

            {/* Particle field */}
            <points ref={pointsRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        args={[positions, 3]}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.025}
                    color="#a5b4fc"
                    sizeAttenuation={true}
                    transparent
                    opacity={0.4}
                    depthWrite={false}
                />
            </points>

            {/* Floating geometric shapes */}
            {shapes.map((shape, i) => (
                <FloatingMesh key={i} {...shape} />
            ))}

            {/* Subtle grid for depth */}
            <GridLines />
        </group>
    );
}
