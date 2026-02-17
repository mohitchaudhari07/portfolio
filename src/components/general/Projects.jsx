import React from "react";
import { FaGithub } from "react-icons/fa";

function Projects() {
  function Netflix() {
    window.open(
      "https://github.com/mohitchaudhari07/Netflix-Gpt.git",
      "_blank",
    );
  }
  function Admission() {
    window.open(
      "https://github.com/mohitchaudhari07/AdmissionPredictor.git",
      "_blank",
    );
  }
  return (
    <div id="projects" className="w-full  h-screen p-5 bg-black">
      <div className="  w-full h-screen">
        <div className="">
          <h1 className="text-6xl text-center font-bold text-white">
            Projects
          </h1>
        </div>
        <div className="flex gap-12 h-[75%] mt-12 p-7">
          <div className="w-full flex flex-col gap-4  rounded-2xl">
            <img
              className="w-full h-1/2 shadow-[0_0_15px_rgba(0,0,0,0.3)] shadow-violet-600 hover:shadow-[0_0_25px_rgba(0,0,0,0.3)] transition-all duration-300 ease-in-out rounded-2xl"
              src="https://res.cloudinary.com/dqgfgmkkc/image/upload/v1771315679/eiaivtnfpuidmfg5tjgw.png"
              alt=""
            />
            <div className=" pl-2">
              <h1 className="text-white/50 text-xl flex gap-2 text-shadow-2xs text-shadow-amber-50 font-extrabold ">
                Spot Hiver{" "}
                <FaGithub className="cursor-pointer" color="white" size={18} />
              </h1>
              <p className="text-white text-shadow-md shadow-white">
                Developed a full-stack MERN application, Spot Hiver, enabling
                users to discover and manage trending locations. Implemented
                authentication, CRUD operations, and responsive design to
                deliver a scalable and user-friendly experience.
              </p>
            </div>
          </div>
          <div className="w-full h-full flex flex-col gap-4 rounded-2xl">
            <img
              className="w-full h-1/2 shadow-[0_0_15px_rgba(0,0,0,0.3)] shadow-violet-600 hover:shadow-[0_0_25px_rgba(0,0,0,0.3)] transition-all duration-300 ease-in-out rounded-2xl"
              src="https://res.cloudinary.com/dqgfgmkkc/image/upload/v1771323701/p38gxs3hb0tg7r9mkga9.png"
              alt=""
            />
            <div className=" pl-2">
              <h1 className="text-white/50 text-xl flex gap-2 text-shadow-2xs text-shadow-amber-50 font-extrabold ">
                Netflix Gpt{" "}
                <FaGithub
                  onClick={Netflix}
                  className="cursor-pointer"
                  color="white"
                  size={18}
                />
              </h1>
              <p className="text-white text-shadow-md shadow-white">
                Netflix GPT is a React-based movie recommendation platform
                powered by Groq AI and TMDB API. It provides intelligent movie
                suggestions, dynamic search, and real-time content browsing with
                state management handled using Redux
              </p>
            </div>
          </div>
          <div className="w-full h-full flex flex-col gap-4 rounded-2xl">
            <img
              className="w-full h-1/2   shadow-[0_0_15px_rgba(0,0,0,0.3)] shadow-violet-600 hover:shadow-[0_0_25px_rgba(0,0,0,0.3)] transition-all duration-300 ease-in-out rounded-2xl"
              src="https://res.cloudinary.com/dqgfgmkkc/image/upload/v1771323495/slf5gtgxwe5ucbmavomc.png"
              alt=""
            />
            <div className="pl-2">
              <h1 className="text-white/50 flex gap-2 text-xl text-shadow-2xs text-shadow-amber-50 font-extrabold ">
                Admission Predictor{" "}
                <FaGithub
                  onClick={Admission}
                  className="cursor-pointer "
                  color="white"
                  size={18}
                />
              </h1>
              <p className="text-white text-shadow-md shadow-white">
                Admission Predictor is an AI-powered MERN stack web application
                that predicts students’ college admission chances based on
                academic scores and cutoffs. It provides safe, target, and dream
                college insights with an interactive and user-friendly
                dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
