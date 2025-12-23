"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function NodeNetwork() {
    const pointsRef = useRef<THREE.Points>(null);
    const linesRef = useRef<THREE.LineSegments>(null);

    const particleCount = 50;

    const [positions, connections] = useMemo(() => {
        const pos = new Float32Array(particleCount * 3);
        const conn = [];

        // Random positions
        for (let i = 0; i < particleCount; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 10;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 5;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
        }

        // Create random connections
        for (let i = 0; i < particleCount; i++) {
            for (let j = i + 1; j < particleCount; j++) {
                const dist = Math.sqrt(
                    Math.pow(pos[i * 3] - pos[j * 3], 2) +
                    Math.pow(pos[i * 3 + 1] - pos[j * 3 + 1], 2) +
                    Math.pow(pos[i * 3 + 2] - pos[j * 3 + 2], 2)
                );
                if (dist < 3) {
                    conn.push(
                        pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2],
                        pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]
                    );
                }
            }
        }

        return [pos, new Float32Array(conn)];
    }, []);

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
            // Pulse effect
            const scale = 1 + Math.sin(state.clock.elapsedTime) * 0.1;
            pointsRef.current.scale.set(scale, scale, scale);
        }
        if (linesRef.current) {
            linesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
            const scale = 1 + Math.sin(state.clock.elapsedTime) * 0.1;
            linesRef.current.scale.set(scale, scale, scale);
        }
    });

    return (
        <group>
            <points ref={pointsRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={particleCount}
                        array={positions}
                        itemSize={3}
                        args={[positions, 3]}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.1}
                    color="#CCFF00"
                    transparent
                    opacity={0.8}
                    sizeAttenuation={true}
                />
            </points>

            <lineSegments ref={linesRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={connections.length / 3}
                        array={connections}
                        itemSize={3}
                        args={[connections, 3]}
                    />
                </bufferGeometry>
                <lineBasicMaterial color="#8B5CF6" transparent opacity={0.3} />
            </lineSegments>
        </group>
    );
}

export default function AIModel() {
    return (
        <div className="w-full h-full absolute inset-0">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                <ambientLight intensity={0.5} />
                <NodeNetwork />
            </Canvas>
        </div>
    );
}
