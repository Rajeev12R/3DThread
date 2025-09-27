"use client";

import React, {useState, useRef, useLayoutEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { Group, Box3, Vector3, Mesh, MeshStandardMaterial } from "three";

type GLTFResult = {
  scene: Group;
};

interface ModelViewerProps {
  garmentColor: string;
}

const ModelViewer: React.FC<ModelViewerProps> = ({ garmentColor, ...props }) => {
  const { scene } = useGLTF("/oversized_t-shirt/scene.gltf") as GLTFResult;
  const ref = useRef<Group>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const box = new Box3().setFromObject(ref.current);
    const center = new Vector3();
    const size = box.getSize(new Vector3());

    box.getCenter(center);
    ref.current.position.sub(center);
    ref.current.position.y += size.y / 2;
    const scale = 1.5 / size.length();
    ref.current.scale.setScalar(scale);
    ref.current.traverse((child) => {
      if((child as Mesh).isMesh) {
        const mesh = child as Mesh;
        mesh.material = new MeshStandardMaterial({
          color: garmentColor,
          roughness: 0.5,
          metalness: 0.1
        })
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    })
  }, [garmentColor]);

  return <primitive ref={ref} object={scene} {...props} />;
};

useGLTF.preload("/oversized_t-shirt/scene.gltf");
export default ModelViewer;
