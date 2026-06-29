import { motion } from "framer-motion";
import profile from "../assets/about.png";

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 bg-white"
    >

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">


        <motion.div
        initial={{opacity:0,x:-80}}
        whileInView={{opacity:1,x:0}}
        transition={{duration:0.8}}
        viewport={{once:true}}
        >

          <img
          src={profile}
          className="rounded-[40px] shadow-xl"
          />

        </motion.div>




        <motion.div

        initial={{opacity:0,x:80}}
        whileInView={{opacity:1,x:0}}
        transition={{duration:0.8}}
        viewport={{once:true}}

        >

        <h4 className="text-blue-600 mb-3">

        About Me

        </h4>


        <h2 className="text-5xl font-bold mb-8">

        Passionate Full Stack Developer

        </h2>



<p className="text-gray-600 leading-8">

I completed my B.Tech in Computer Science in 2026 and am currently working as a Full Stack Developer Intern at Mindpik Technologies Pvt Ltd.

I specialize in building responsive, scalable web applications using React, Node.js and modern technologies.

Alongside development, my athletic background has strengthened discipline, consistency and teamwork.

</p>



<div className="grid grid-cols-2 gap-6 mt-10">

<div>

<h1 className="font-bold text-3xl">

10+

</h1>

<p>

Projects Built

</p>

</div>



<div>

<h1 className="font-bold text-3xl">

1+

</h1>

<p>

Years Experience

</p>

</div>


</div>

        </motion.div>

      </div>

    </section>
  );
}