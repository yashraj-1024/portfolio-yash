import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

function ParticlesBackground() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1,
        },

        background: {
          color: {
            value: "#0f172a",
          },
        },

        fpsLimit: 60,

        particles: {
          number: {
            value: 60,
          },

          color: {
            value: ["#38bdf8", "#9333ea", "#ec4899"],
          },

          links: {
            enable: true,
            distance: 150,
            color: "#38bdf8",
            opacity: 0.3,
          },

          move: {
            enable: true,
            speed: 1.5,
          },

          size: {
            value: {
              min: 2,
              max: 5,
            },
          },

          opacity: {
            value: 0.5,
          },
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "repulse",
            },
          },

          modes: {
            repulse: {
              distance: 120,
            },
          },
        },
      }}
    />
  );
}

export default ParticlesBackground;