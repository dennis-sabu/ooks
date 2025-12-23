"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Environment } from "@react-three/drei";
import * as THREE from "three";

function PhoneMesh() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            // Rotate the phone
            groupRef.current.rotation.y += 0.005;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Phone Body */}
            <mesh>
                <boxGeometry args={[1.2, 2.4, 0.15]} />
                <meshStandardMaterial color="#1a1a1a" roughness={0.1} metalness={0.9} />
            </mesh>

            {/* Screen */}
            <mesh position={[0, 0, 0.08]}>
                <planeGeometry args={[1.1, 2.3]} />
                <meshStandardMaterial color="#000" emissive="#8B5CF6" emissiveIntensity={0.2} />
            </mesh>

            {/* Notch/island */}
            <mesh position={[0, 1.05, 0.081]}>
                <planeGeometry args={[0.3, 0.08]} />
                <meshBasicMaterial color="#000" />
            </mesh>

            {/* App Icons Grid Mockup */}
            {[...Array(6)].map((_, i) => (
                <mesh key={i} position={[(i % 2 - 0.5) * 0.6, 0.5 - Math.floor(i / 2) * 0.4, 0.09]}>
                    <planeGeometry args={[0.25, 0.25]} />
                    <meshStandardMaterial color={i % 2 === 0 ? "#CCFF00" : "#ffffff"} />
                </mesh>
            ))}

        </group>
    );
}

export default function PhoneModel() {
    return (
        <div className="w-full h-full absolute inset-0">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 3.5]} />
                <ambientLight intensity={1} />
                <pointLight position={[10, 10, 10]} intensity={2} />
                <Float speed={3} rotationIntensity={1} floatIntensity={0.5}>
                    <PhoneMesh />
                </Float>
                <Environment preset="studio" />
            </Canvas>
        </div>
    );
}
