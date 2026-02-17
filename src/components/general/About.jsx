import React from "react";
import Dock from "../ui/Dock";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { LiaHackerrank } from "react-icons/lia";

const About = () => {
  const items = [
    {
      icon: <FaLinkedin color="white" size={22} />,
      label: "LinkedIn",
      onClick: () => {
        window.open(
          "https://www.linkedin.com/in/mohit-chaudhari-20456a249",
          "_blank",
        );
      },
    },
    {
      icon: <FaGithub color="white" size={18} />,
      label: "Github",
      onClick: () => {
        window.open(
          "https://github.com/mohitchaudhari07",
          "_blank"
        )
      },
    },
    {
      icon: <SiLeetcode color="white" size={18} />,
      label: "LeetCode",
      onClick: () => {
        window.open(
          "https://leetcode.com/u/mohitchaudhari07/",
          "_blank"
        )
      },
    },
    {
      icon: <LiaHackerrank color="white" size={18} />,
      label: "HackerRank",
      onClick: () => {
        window.open(
          "https://www.hackerrank.com/profile/chaudharymohit91",
          "_blank"
        )
      }
    },
  ];
  return (
    <div
      id="about"
      className="flex h-screen absolute top-full w-full gap-3 overflow-x-clip p-3"
    >
      <div className="w-full flex justify-center items-center">
        <img
          className="w-1/2 rounded-3xl "
          src="https://res.cloudinary.com/dqgfgmkkc/image/upload/v1771271698/kcisqughgxtvaigtctbe.jpg"
          alt=""
        />
      </div>
      <div className="w-full  flex flex-col pl-4  justify-center ">
        <p className=" text-white text-xl leading-8">
          I am a Full-Stack Developer specializing in building modern,
          responsive, and performance-driven web applications. I enjoy
          transforming ideas into real-world digital products using technologies
          like React, Node.js, Express, and MongoDB.
          <br />I have hands-on experience developing AI-integrated platforms,
          admission prediction systems, and scalable MERN stack applications. My
          focus is on writing clean code, designing intuitive user interfaces,
          and delivering end-to-end solutions that solve real problems.
        </p>
        <div className="pl-32">
          <Dock
            items={items}
            panelHeight={68}
            baseItemSize={50}
            magnification={70}
          />
        </div>
      </div>
    </div>
  );
};

export default About;
