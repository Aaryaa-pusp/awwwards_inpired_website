import { useGSAP } from "@gsap/react";
import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipanimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=500 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipanimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
      ease: "power2.out",
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <h2 className="font-general text-sm uppercase md:text-[32px]">
          welcome to zentry
        </h2>

        <div className="mt-5 text-center text-4xl uppercase leading-[0.8] md:text-[6rem]">
          disc<b>o</b>ver the world's <br /> l<b>a</b>rgest shared adventure
        </div>

        <div className="about-subtext">
          <p>The Game of Games begins-your life, now an epic MMORPG</p>
          <p className="text-gray-500">
            Zentry unites every player from countless games and platform
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen relative" id="clip">
        <div
          className="mask-clip-path about-image "
          style={{
            width: "200px",
            height: "400px",
            borderRadius: "1rem",
            overflow: "hidden",
          }}
        >
          <img
            src="/img/about.webp"
            alt="background"
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
