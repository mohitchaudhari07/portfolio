import React from "react";
import { FaReact, FaNodeJs, FaJs, FaJava } from "react-icons/fa";
import {
  SiRedux,
  SiMysql,
  SiExpress,
  SiMongodb,
} from "react-icons/si";

export default function Skills() {
  return (
    <div
      id="skills"
      className="absolute top-[70%] w-full h-200  flex flex-col items-center justify-center overflow-hidden text-white"
    >
      {/* Heading */}
      <div className="text-center mb-16 px-4">
        <h1 className="text-2xl md:text-3xl font-semibold">
          I love working across the{" "}
          <span className="text-purple-400">full development</span> stack
        </h1>
        <p className="text-gray-400 mt-2 text-sm md:text-base">
          to create impactful web platforms.
        </p>
      </div>

      {/* Orbit Container */}
      <div className="relative mt-35 flex items-center justify-center">
        {/* Glow Rings */}
        <div className="absolute w-105 h-105 border border-purple-500/20 rounded-full animate-spin-slow"></div>
        <div className="absolute w-130 h-130 border border-purple-500/10 rounded-full animate-spin-reverse"></div>

        {/* Center Logo */}
        <div className="relative w-40 h-40 rounded-full bg-purple-600 hover:w-46 hover:h-46 flex items-center justify-center shadow-[0_0_80px_20px_rgba(168,85,247,0.6)]">
          <span className="text-5xl font-bold text-white">Skills</span>
        </div>

        {/* Icons Orbit */}
        <div className="absolute w-130 h-130 animate-spin-slow">
          {/* Icon Items */}
          <Icon style="top-0 left-1/2 -translate-x-1/2">
            <FaReact />
          </Icon>

          <Icon style="top-16 right-10">
            <FaNodeJs />
          </Icon>

          <Icon style="top-1/2 right-0 -translate-y-1/2">
            <FaJs />
          </Icon>

          <Icon style="bottom-16 right-10">
            <SiRedux />
          </Icon>

          <Icon style="bottom-0 left-1/2 -translate-x-1/2">
            <FaJava />
          </Icon>

          <Icon style="bottom-16 left-10">
            <SiExpress />
          </Icon>

          <Icon style="top-1/2 left-0 -translate-y-1/2">
            <SiMongodb />
          </Icon>

          <Icon style="top-16 left-10">
            <SiMysql />
          </Icon>
        </div>
      </div>
    </div>
  );
}

/* Reusable Icon Wrapper */
function Icon({ children, style }) {
  return (
    <div
      className={`absolute ${style} w-12 h-12 flex items-center justify-center 
      bg-[#15151d] rounded-full text-purple-400 text-2xl
      shadow-lg border hover:w-14 hover:h-14 hover:cursor-pointer transition-all duration-200 ease-in-out border-purple-500/20`}
    >
      {children}
    </div>
  );
}
