"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Icosahedron, Torus, Octahedron } from "@react-three/drei";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";

export default function FloatingShapes() {
    const { mouse, viewport } = useThree();
    const group = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (!group.current) return;
        // Subtle rotation based on mouse position
        const x = (mouse.x * viewport.width) / 20; // Reduced sensitivity
        const y = (mouse.y * viewport.height) / 20;

        group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, y, 0.05);
        group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x, 0.05);
    });

    const materialProps = {
        color: "#4f46e5", // Indigo-600
        roughness: 0,
        metalness: 0.5,
        transparent: true,
        opacity: 0.8,
    };

    return (
        <group ref={group}>
            <Float speed={1.5} rotationIntensity={1} floatIntensity={1} floatingRange={[-0.5, 0.5]}>
                <Icosahedron args={[1, 1]} position={[-2, 1, 0]}>
                    <meshStandardMaterial {...materialProps} color="#4338ca" />
                </Icosahedron>
            </Float>

            <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5} floatingRange={[-1, 1]}>
                <Torus args={[0.8, 0.2, 16, 100]} position={[2, -1, -2]}>
                    <meshStandardMaterial {...materialProps} color="#6366f1" />
                </Torus>
            </Float>

            <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
                <Octahedron args={[1.5]} position={[0, 0, -5]} rotation={[0, 0, Math.PI / 4]}>
                    <meshStandardMaterial {...materialProps} color="#312e81" />
                </Octahedron>
            </Float>
        </group>
    );
}
