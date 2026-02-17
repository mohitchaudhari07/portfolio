import React from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

export default function Contact() {
  return (
    <div
      id="contact"
      className="w-full min-h-screen p-8 bg-black text-white flex items-center justify-center"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Contact Form */}
        <div className="bg-[#0f0f14]/60 border border-purple-700/20 rounded-2xl p-8 backdrop-blur-md shadow-lg">
          <h2 className="text-3xl font-bold text-white mb-4">Get in touch</h2>
          <p className="text-gray-400 mb-6">
            I’m open to new opportunities and collaborations. Send a message and
            I’ll get back to you.
          </p>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              className="px-4 py-3 rounded-lg bg-[#0b0b0f] border border-purple-500/10 placeholder-gray-400 text-white "
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              className="px-4 py-3 rounded-lg bg-[#0b0b0f] border border-purple-500/10 placeholder-gray-400 text-white "
            />
            <textarea
              name="message"
              placeholder="Your message"
              rows={6}
              className="px-4 py-3 rounded-lg bg-[#0b0b0f] border border-purple-500/10 placeholder-gray-400 text-white  resize-none"
            />

            <div className="flex items-center gap-4">
              <button
                type="button"
                className="px-6 py-3 rounded-full bg-purple-600 hover:bg-purple-500 transition text-white font-medium"
              >
                Send Message
              </button>
              <button
                type="button"
                className="px-4 py-3 rounded-full bg-white/10 hover:bg-white/20 transition text-white"
              >
                Email Me
              </button>
            </div>
          </form>
        </div>

        {/* Right: Contact Info */}
        <div className="bg-[#0f0f14]/40 border border-purple-700/10 rounded-2xl p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Contact info</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div className="text-purple-400 mt-1">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Email</div>
                  <div className="text-white">chaudharymohit961@example.com</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-purple-400 mt-1">
                  <FaPhone size={20} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Phone</div>
                  <div className="text-white">8379957296</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-purple-400 mt-1">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Location</div>
                  <div className="text-white">Pune, India</div>
                </div>
              </div>
            </div>
          </div>

        
        </div>
      </div>
    </div>
  );
}
