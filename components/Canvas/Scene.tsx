"use client";

import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { Suspense } from "react";
import ParticleField from "./ParticleField";

export default function Scene() {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            zIndex: -10,
            pointerEvents: 'none',
            background: 'radial-gradient(ellipse at 50% 0%, #1a1a2e 0%, #0b0c15 50%, #050508 100%)'
        }}>
            <Canvas 
                dpr={[1, 2]} 
                gl={{ 
                    antialias: true, 
                    alpha: true,
                    powerPreference: 'high-performance'
                }}
            >
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
                <fog attach="fog" args={['#0b0c15', 5, 25]} />
                <Suspense fallback={null}>
                    <ParticleField />
                </Suspense>
            </Canvas>
        </div>
    );
}
