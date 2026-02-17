import React from "react";
import { Link } from "react-scroll";

function NavBar() {
   
  return (
    <div id="home" className="navbar  absolute top-0 left-1/3 w-full p-4 z-10">
      <div className="bg-white/20 backdrop-blur-3xl  w-1/3 justify-center rounded-full p-1 flex gap-4">
        <Link
          className="px-3 transition duration-300 ease-in-out py-2 rounded-full  text-white cursor-pointer hover:bg-violet-400/25 font-medium "
          to="home"
          smooth
          duration={500}
        >
          Home
        </Link>
        <Link
          className="px-3 transition duration-300 ease-in-out py-2 rounded-full  text-white cursor-pointer hover:bg-violet-400/25 font-medium "
          to="about"
          smooth
          duration={500}
        >
          About
        </Link>
        <Link
          className="px-3 transition duration-300 ease-in-out py-2 rounded-full  text-white cursor-pointer hover:bg-violet-400/25 font-medium "
          to="skills"
          smooth
          duration={500}
        >
          Skills
        </Link>

        <Link
          className="px-3 transition duration-300 ease-in-out py-2 rounded-full  text-white cursor-pointer hover:bg-violet-400/25 font-medium "
          to="projects"
          smooth
          duration={500}
        >
          Projects
        </Link>
        <Link
          className="px-3 transition duration-300 ease-in-out py-2 rounded-full  text-white cursor-pointer hover:bg-violet-400/25 font-medium "
          to="contact"
          smooth
          duration={500}
        >
          Contact
        </Link>
      </div>
    </div>
  );
}

export default NavBar;
