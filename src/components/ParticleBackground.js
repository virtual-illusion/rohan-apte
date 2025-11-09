
import React from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticleBackground() {
  const particlesInit = async (engine) => {
    await loadFull(engine);
  };

  return (
    <Particles
      init={particlesInit}
      className="pointer-events-none fixed inset-0 -z-10"
      options={{
        fullScreen: { enable: false },
        fpsLimit: 60,
        background: { color: { value: "transparent" } },
        particles: {
          number: { value: 40, density: { enable: true, area: 800 } },
          color: { value: ["#06b6d4", "#7c3aed", "#60a5fa"] },
          shape: { type: "circle" },
          opacity: { value: 0.08, random: { enable: true, minimumValue: 0.02 } },
          size: { value: { min: 1, max: 6 } },
          move: { enable: true, speed: 0.5, direction: "none", outModes: { default: "out" } },
          links: { enable: true, distance: 180, color: "#0ea5a4", opacity: 0.05, width: 1 },
        },
        interactivity: {
          detectsOn: "canvas",
          events: { onHover: { enable: true, mode: "repulse" }, onClick: { enable: false } },
          modes: { repulse: { distance: 120 } },
        },
        detectRetina: true,
      }}
    />
  );
}
