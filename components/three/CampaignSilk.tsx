"use client";
import { useEffect, useRef } from "react";
import type { WebGLRenderer } from "three";

/** A decorative silk panel; the product photograph stays true to the garment. */
export default function CampaignSilk() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current!;
    const enabled = matchMedia("(min-width: 721px) and (prefers-reduced-motion: no-preference)");
    let generation = 0;
    let dispose: (() => void) | undefined;

    async function mount() {
      const current = ++generation;
      dispose?.();
      dispose = undefined;
      if (!enabled.matches) return;
      const THREE = await import("three");
      if (current !== generation) return;
      let renderer: WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      } catch {
        return; // The CSS textile background remains visible without WebGL.
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      element.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.z = 3;
      const geometry = new THREE.PlaneGeometry(2.5, 2.5, 96, 40);
      const material = new THREE.MeshPhysicalMaterial({
        color: 0x75213d, roughness: 0.65, sheen: 1,
        sheenColor: 0xf8bbc2, sheenRoughness: 0.4,
      });
      const fabric = new THREE.Mesh(geometry, material);
      scene.add(fabric, new THREE.AmbientLight(0xffddd4, 1.2));
      const light = new THREE.DirectionalLight(0xffe6d1, 3);
      light.position.set(-3, 2, 2);
      scene.add(light);
      const positions = geometry.attributes.position;
      let elapsed = 0;
      let last = 0;
      let visible = false;
      function frame(now: number) {
        if (last && now - last < 32) return;
        elapsed += last ? Math.min(now - last, 80) / 1000 : 0;
        last = now;
        for (let i = 0; i < positions.count; i++) {
          const x = positions.getX(i);
          const y = positions.getY(i);
          const fold = 9 * x - 3 * y + 1.7 * y * y + 0.48 * Math.sin(y * 2 + elapsed * 0.45);
          positions.setZ(i, 0.105 * Math.cos(fold) + 0.027 * Math.cos(2 * fold + 0.5));
        }
        positions.needsUpdate = true;
        geometry.computeVertexNormals();
        renderer.render(scene, camera);
      }
      const resize = new ResizeObserver(() => renderer.setSize(element.clientWidth, element.clientHeight));
      resize.observe(element);
      function playback() {
        last = 0;
        renderer.setAnimationLoop(visible && !document.hidden ? frame : null);
      }
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        playback();
      });
      observer.observe(element);
      document.addEventListener("visibilitychange", playback);
      dispose = () => {
        observer.disconnect();
        resize.disconnect();
        document.removeEventListener("visibilitychange", playback);
        renderer.setAnimationLoop(null);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }
    void mount();
    enabled.addEventListener("change", mount);
    return () => {
      generation++;
      enabled.removeEventListener("change", mount);
      dispose?.();
    };
  }, []);
  return <div className="campaign-silk" ref={host} aria-hidden="true" />;
}
