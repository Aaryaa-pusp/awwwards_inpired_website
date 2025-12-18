import React, { useEffect, useRef, useState } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { VscLoading } from "react-icons/vsc";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const [currentIndex, setcurrentINdex] = useState(1);
  const [hasClicked, sethasClicked] = useState(false);
  const [isloading, setisloading] = useState(true);
  const [loadedvdos, setloadedvdos] = useState(1);

  const totalvdos = 4;
  const nextvdoref = useRef(null);

  const handleVideoLoaded = () => {
    setloadedvdos((prev) => prev + 1);
  };

  const upcomingvdo = (currentIndex % totalvdos) + 1;

  const handeMiniVdClick = () => {
    sethasClicked(true);
    setcurrentINdex(upcomingvdo);
  };

  useEffect(()=>{
    if(loadedvdos===totalvdos-1)
      setisloading(false);
  },[loadedvdos])

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", {
          visibility: "visible",
        });

        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          duration: 1,
          ease: "power1.inOut",
          height: "100%",
          width: "100%",
          onStart: () => nextvdoref.current.play(),
        });

        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [currentIndex], revertOnUpdate: true }
  );

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: " polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)",
      borderRadius: "0 0 40% 50px",
    });

    gsap.from("#video-frame", {
      clipPath: " polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0 0 0 0",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        scrub: true,
        end: "bottom center",
      },
    });
  });

  const getvdosrc = (index) => `vdo/hero-${index}.mp4`;

  return (
    <div className="relative h-vdh w-screen overflow-x-hidden">
      {isloading && (
        <div className="flex justify-center items-center absolute z-[100] inset-0 overflow-hidden bg-violet-50">
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
      )}
      <div id="video-frame">
        <div>
          <div className="mask-clip-path absolute-center video-frame-inside">
            <div
              onClick={handeMiniVdClick}
              className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
            >
              <video
                src={getvdosrc(upcomingvdo)}
                ref={nextvdoref}
                loop
                muted
                id="current-video"
                className="size-64 origin-center scale-150 object-cover object-center"
                onLoadedData={handleVideoLoaded}
              />
            </div>
          </div>

          <video
            ref={nextvdoref}
            src={getvdosrc(currentIndex)}
            loop
            muted
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
            onLoadedData={handleVideoLoaded}
          />

          <video
            src={getvdosrc(currentIndex)}
            autoPlay
            loop
            muted
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoaded}
          />
        </div>

        <h1 className="special-font hero-heading absolute bottom-5 right-10 z-40 text-blue-50 text-[100px]">
          <b>GAMING</b>
        </h1>
        <div className="special-font absolute left-0 top-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100 text-[100px]">
              <b>REDEFINE</b>
            </h1>
            <p className="mb-5 max-w-64 font-robert-regular text-blue-100 text-xl">
              Enter the metagame <br /> Unleash the play Economy
            </p>
            <Button
              id="watch-trailer"
              title="Watch Trailer"
              leftIcon={<TiLocationArrow />}
              containerClass="!bg-yellow-300 flex-center gap-1"
            />
          </div>
        </div>
      </div>
      <h1 className="special-font absolute bottom-5 right-10 !text-black text-[100px]">
        <b>GAMING</b>
      </h1>
    </div>
  );
};

export default Hero;
