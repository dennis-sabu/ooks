"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Environment } from "@react-three/drei";
import * as THREE from "three";

function BrowserMesh() {
    const meshRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
            meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.5) * 0.05;
        }
    });

    return (
        <group ref={meshRef}>
            {/* Browser Window Frame */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[3, 2, 0.1]} />
                <meshStandardMaterial color="#1a1a1a" roughness={0.2} metalness={0.8} />
            </mesh>

            {/* Screen Content */}
            <mesh position={[0, -0.1, 0.06]}>
                <planeGeometry args={[2.8, 1.6]} />
                <meshStandardMaterial color="#000" emissive="#111" emissiveIntensity={0.5} />
            </mesh>

            {/* Header Dot 1 */}
            <mesh position={[-1.2, 0.8, 0.06]}>
                <circleGeometry args={[0.05]} />
                <meshBasicMaterial color="#ff5f56" />
            </mesh>
            {/* Header Dot 2 */}
            <mesh position={[-1.0, 0.8, 0.06]}>
                <circleGeometry args={[0.05]} />
                <meshBasicMaterial color="#ffbd2e" />
            </mesh>
            {/* Header Dot 3 */}
            <mesh position={[-0.8, 0.8, 0.06]}>
                <circleGeometry args={[0.05]} />
                <meshBasicMaterial color="#27c93f" />
            </mesh>

            {/* Mock Code Lines */}
            <mesh position={[-0.5, 0.4, 0.07]}>
                <planeGeometry args={[1.5, 0.05]} />
                <meshBasicMaterial color="#333" />
            </mesh>
            <mesh position={[-0.5, 0.2, 0.07]}>
                <planeGeometry args={[1.0, 0.05]} />
                <meshBasicMaterial color="#444" />
            </mesh>
            <mesh position={[-0.5, 0.0, 0.07]}>
                <planeGeometry args={[1.8, 0.05]} />
                <meshBasicMaterial color="#222" />
            </mesh>
        </group>
    );
}

export default function BrowserModel() {
    return (
        <div className="w-full h-full absolute inset-0">
            <Canvas style={{ pointerEvents: "none" }}>
                <PerspectiveCamera makeDefault position={[0, 0, 4]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <BrowserMesh />
                </Float>
                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
