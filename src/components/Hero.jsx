import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

import profile from "../assets/profile.jpeg";
import resume from "../assets/resume.pdf";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 bg-slate-50">

      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full blur-[120px] opacity-40" />

        <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-200 rounded-full blur-[120px] opacity-40" />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md border border-slate-200 mb-8">

            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

            <span className="text-sm font-medium text-slate-700">
              Available for Opportunities
            </span>

          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-slate-900">

            Prem Kumar{" "}

            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sah
            </span>

          </h1>

          {/* Typing */}
          <div className="text-2xl md:text-3xl mt-6 font-semibold text-slate-700">

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "React Developer",
                2000,
                "Frontend Engineer",
                2000,
                "Problem Solver",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />

          </div>

          {/* Intro */}
          <p className="mt-8 text-lg leading-8 text-slate-600 max-w-2xl">

            B.Tech graduate in Computer Science (2026) and currently
            working as a Full Stack Developer Intern at{" "}

            <span className="font-semibold text-slate-800">
              Mindpik Technologies Pvt Ltd
            </span>.

            I build scalable, user-centric web applications using
            modern technologies and enjoy transforming ideas into
            impactful digital experiences.

          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-slate-900 text-white hover:scale-105 transition"
            >

              View Projects

              <FaArrowRight />

            </a>

            <a
              href={resume}
              download
              className="px-8 py-4 rounded-full border border-slate-300 bg-white hover:bg-slate-900 hover:text-white transition"
            >

              Download Resume

            </a>

          </div>

          {/* Socials */}
          <div className="flex gap-6 mt-10 text-slate-700">

            <a
              href="https://github.com/Premsah12"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 transition"
            >

              <FaGithub size={24} />

            </a>

            <a
              href="https://www.linkedin.com/in/prem-kumar-sah-9a416a303/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 transition"
            >

              <FaLinkedin size={24} />

            </a>

            <a
              href="mailto:prem74884@gmail.com"
              className="hover:text-blue-600 transition"
            >

              <FaEnvelope size={24} />

            </a>

          </div>

          {/* Stats */}
          <div className="flex gap-12 mt-12">

            <div>

              <h3 className="text-3xl font-bold text-slate-900">
                10+
              </h3>

              <p className="text-slate-500">
                Projects Built
              </p>

            </div>

            <div>

              <h3 className="text-3xl font-bold text-slate-900">
                1+
              </h3>

              <p className="text-slate-500">
                Years Experience
              </p>

            </div>

          </div>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="relative"
          >

            <div className="absolute inset-0 bg-blue-300 blur-[120px] rounded-full opacity-30" />

            <img
              src={profile}
              alt="Prem Kumar Sah"
              className="
                relative
                w-[350px]
                md:w-[420px]
                h-[450px]
                md:h-[520px]
                object-cover
                rounded-[40px]
                shadow-2xl
                border
                border-white
              "
            />

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}