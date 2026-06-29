import { motion } from "framer-motion";

const skills = [
  "React",
  "JavaScript",
  "Tailwind",
  "Node.js",
  "Express",
  "MongoDB",
  "Java",
  "Git",
  "GitHub",
  "MySQL",
  "HTML",
  "CSS",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 bg-white px-6"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">

          Skills & Technologies

        </h2>


        <div className="grid md:grid-cols-4 gap-8">

          {skills.map((skill,index)=>(

<motion.div

key={index}

initial={{opacity:0,y:50}}
whileInView={{opacity:1,y:0}}

transition={{
delay:index*0.1
}}

viewport={{once:true}}

className="bg-slate-50 p-8 rounded-3xl shadow hover:shadow-xl hover:-translate-y-2 transition"

>

<h3 className="text-xl font-semibold">

{skill}

</h3>

</motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}