import React, { useState } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="absolute z-50 w-full bg-transparent p-4"> {/* Changed bg-violet-300 to bg-transparent */}
      <div className="flex w-full items-center justify-between">
        <img src="/img/logo.png" alt="LOGO" className="h-12 w-auto" />

        <div className="hidden items-center gap-6 md:flex">
          <ul className=" flex gap-6 text-white font-semibold cursor-pointer">
            <li className="underlinecustom">NEXUS</li>
            <li className="underlinecustom">VAULT</li>
            <li className="underlinecustom">PROLOGUE</li>
            <li className="underlinecustom">ABOUT</li>
            <li className="underlinecustom">CONTACT</li>
          </ul>
          <Button
            title="products"
            rightIcon={<TiLocationArrow />}
            containerClass="!bg-blue-50 flex-center gap-1 mr-[20px]"
          />
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <AiOutlineClose size={24} color="white" />
            ) : (
              <AiOutlineMenu size={24} color="white" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="absolute left-0 top-full flex w-full flex-col items-center gap-4 bg-transparent p-4 md:hidden"> {/* Also changed for the mobile menu */}
          <ul className="flex flex-col items-center gap-4 text-white font-semibold cursor-pointer">
            <li>NEXUS</li>
            <li>VAULT</li>
            <li>PROLOGUE</li>
            <li>ABOUT</li>
            <li>CONTACT</li>
          </ul>
          <Button
            title="products"
            rightIcon={<TiLocationArrow />}
            containerClass="!bg-blue-50 flex-center gap-1"
          />
        </div>
      )}
    </nav>
  );
};

export default Navbar;

// .nav:hover{
//     color: white;
//     cursor: pointer;
// }

// .nav::after{
//     content: '';
//     position: absolute;
//     width: 0;
//     height: 4px;
//     top: 0;
//     left: 50%;
//     transform: translateX(-50%);
//     background-color: #85f7ff;
//     transition: width 0.3s ease;
// }

// .nav:hover::after{
//     width: 80%;
// }

// .nav::before {
//   content: '';
//   position: absolute;
//   top: 50%;
//   left: 50%;
//   transform: translate(-50%, -50%);
//   width: 0;
//   height: 0;
//   border-radius: 50%;
//   filter: blur(30px);
//   background: radial-gradient(circle, #85f7ff 0%, #85f7ff 80%);
//   opacity: 0;
//   transition: all 0.4s ease;
//   z-index: -1;
// }

// .nav:hover::before {
//   width: 40px;
//   height: 40px;
//   opacity: 1;
// }
