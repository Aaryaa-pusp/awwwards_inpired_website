import React, { useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

const Bentotilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef();

  const handleMouseMove = (e) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = (y / height - 0.5) * 10; 
    const rotateY = (x / width - 0.5) * -10;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    );
  };

  const handleMouseLeave = () => {
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg)");
  };

  return (
    <div
      className={`transition-transform duration-200 ease-out ${className}`}
      ref={itemRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

const Bentocard = ({ src, title, description }) => {
  return (
    <div className="relative size-full">
      <video
        src={src}
        loop
        muted
        autoPlay
        className="absolute left-0 top-0 h-full w-full object-cover object-center"
      />
      <div className="relative h-full w-full z-10 flex flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="special-font text-[50px] text-blue-50">{title}</h1>
          {description && (
            <p className="flex flex-wrap mt-3 max-w-64 text-xs md:text-base">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <div>
      <section className="bg-black pb-52">
        <div className="container mx-auto px-3 md:px-10">
          <div className="px-5 py-32">
            <p className="text-3xl text-white text-lg text-blue-50">
              Into the Metagame
            </p>
            <p className="flex flex-wrap text-white font-circular-web max-w-[600px] opacity-50 ">
              Immerse yourself in a rich and ever-expanding universe where a
              vibrant array of products converge into an interconnected overlay
              experience on you world
            </p>
          </div>

          <Bentotilt className="border border-white/20 relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
            <Bentocard
              src="/vdo/feature-1.mp4"
              title={
                <>
                  <b>RADIANT</b>
                </>
              }
              description="A cross-platform metagame app, turning your activities across Web2 and Web3 games into a rewarding adventure."
            />
          </Bentotilt>

          <div className="grid h-[135vh] grid-cols-2 grid-rows-3 gap-7">
            <Bentotilt className="bento-tilt_1 rowspan-1 md:col-span-1 md:row-span-2">
              <Bentocard
                src="/vdo/feature-2.mp4"
                title={
                  <>
                    <b>ZIGMA</b>
                  </>
                }
                description="An anime and gaming-inspired NFT collection - the IP primed for expansion."
              />
            </Bentotilt>

            <Bentotilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
              <Bentocard
                src="/vdo/feature-3.mp4"
                title={
                  <>
                    <b>NEXUS</b>
                  </>
                }
                description="A gamified social hub, adding a new dimension of play to social interaction for Web3 communities."
              />
            </Bentotilt>

            <Bentotilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
              <Bentocard
                src="/vdo/feature-4.mp4"
                title={
                  <>
                    <b>AZUL</b>
                  </>
                }
                description="A cross-world AI Agent - elevating your gameplay to be more fun and productive."
              />
            </Bentotilt>

            <Bentotilt className="bento-tilt_2 ">
              <div className="flex size-full flex-col justify-between bg-[#101B97] p-5">
                <h1 className="uppercase md:text-6xl text-4xl font-black font-zentry max-w-80">
                  More Coming Soon
                </h1>
                <TiLocationArrow className="m-5 scale-[5] self-end" />
              </div>
            </Bentotilt>
            <Bentotilt className="bento-tilt_2">
              <video
                src="/vdo/feature-5.mp4"
                loop
                muted
                autoPlay
                className="h-full w-full object-cover object-center"
              />
            </Bentotilt>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
