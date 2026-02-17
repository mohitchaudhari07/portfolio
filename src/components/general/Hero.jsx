import React from "react";
import TextPressure from "../ui/TextPressure";
import { FaUnsplash } from "react-icons/fa";
import { Link } from "react-scroll";

function Hero() {
  function resumeDownload() {
    window.open(
      "https://drive.google.com/file/d/1sjzJ7jztEIMSleFFb_k5ghC7MvRVwEwW/view?usp=sharing",
      "_blank",
    );
  }
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "17%",
        transform: "translate(-50%, -50%)",
        height: "220px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <TextPressure
        text="Hi I’m Mohit Chaudhari"
        flex
        alpha={false}
        stroke={false}
        width
        weight
        italic
        textColor="#ffffff"
        strokeColor="#5227FF"
        minFontSize={56}
      />
      <TextPressure
        text="Full-Stack Developer Crafting Digital Experiences"
        flex
        alpha={false}
        stroke={false}
        width
        weight
        italic
        textColor="#ffffff"
        strokeColor="#5227FF"
        minFontSize={56}
      />
      <div className="flex gap-4 ">
        <Link to="contact" className="px-4 py-2 rounded-full text-black bg-white cursor-pointer hover:bg-violet-800/30 hover:text-white transition duration-500 ease-in-out">
          👋Let's talk
        </Link>
        <button
          onClick={resumeDownload}
          className="px-4 py-2 rounded-full text-white bg-white/20 backdrop-blur-lg cursor-pointer  hover:bg-violet-800/30 hover:text-white transition duration-500 ease-in-out"
        >
          Resume
        </button>
      </div>
    </div>
  );
}

export default Hero;
