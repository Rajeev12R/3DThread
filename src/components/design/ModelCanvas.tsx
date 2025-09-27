'use client';
import React, { Suspense, useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, TransformControls, Text } from "@react-three/drei";
import { Group } from "three";
import ModelViewer from "./ModelViewer";

export interface DesignText {
  id: string;
  text: string;
  fontSize: number;
  fontFamily: string;
  position: [number, number, number];
}

interface ModelCanvasProps {
  garmentColor: string;
  backgroundColor: string;
  texts: DesignText[];
  setTexts: (texts: DesignText[]) => void;
  selectedTextId: string | null;
  setSelectedTextId: (id: string | null) => void;
}

export default function ModelCanvas({
  garmentColor, backgroundColor,
  texts, setTexts,
  selectedTextId, setSelectedTextId
}: ModelCanvasProps) {

  const boxRef = useRef<Group>(null);
  const transformControlsRef = useRef<any>(null);

  // Deselect when clicking outside of text
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // Check if click is on canvas (not on UI elements)
      if (e.target instanceof HTMLCanvasElement) {
        setSelectedTextId(null);
      }
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [setSelectedTextId]);

  return (
    <div className="w-full h-[80vh] relative">
      <Canvas
        camera={{ position: [0, 1.2, 3], fov: 50 }}
        style={{ background: backgroundColor }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        <Suspense fallback={null}>
          <group ref={boxRef} position={[0, 0, 0]}>
            <ModelViewer garmentColor={garmentColor} />

            {texts.map((t) => (
              <TransformControls
                key={t.id}
                ref={selectedTextId === t.id ? transformControlsRef : null}
                mode="translate"
                enabled={selectedTextId === t.id}
                onMouseDown={() => setSelectedTextId(t.id)}
                onObjectChange={(e: any) => {
                  if (!e || !e.target) return;
                  const obj = e.target;
                  const newPos = obj.position;
                  setTexts(
                    texts.map((txt) =>
                      txt.id === t.id
                        ? { ...txt, position: [newPos.x, newPos.y, newPos.z] }
                        : txt
                    )
                  );
                }}
              >
                <Text
                  position={t.position}
                  fontSize={t.fontSize / 10}
                  font={`https://fonts.gstatic.com/s/${t.fontFamily.toLowerCase()}/v18/inter.css`}
                  color={selectedTextId === t.id ? "#ff3366" : "#ffffff"}
                  anchorX="center"
                  anchorY="middle"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTextId(t.id);
                  }}
                >
                  {t.text}
                </Text>
              </TransformControls>
            ))}

          </group>
        </Suspense>

        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          enableRotate={true} 
        />
      </Canvas>
    </div>
  )
}