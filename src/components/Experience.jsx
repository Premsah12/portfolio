import { motion } from "framer-motion";

export default function Experience(){

return(

<section className="py-28 px-6 bg-slate-50">

<div className="max-w-5xl mx-auto">


<h2 className="text-5xl font-bold mb-16 text-center">

Experience

</h2>



<div className="border-l-4 border-blue-600 pl-10">


<motion.div

initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}

transition={{duration:.8}}

>

<h3 className="text-2xl font-bold">

Full Stack Developer Intern

</h3>


<p className="text-blue-600">

Mindpik Technologies Pvt Ltd

</p>


<p className="text-gray-500">

14 May 2026 — Present

</p>



<ul className="mt-5 text-gray-600 leading-8">

<li>

• Developing full stack applications

</li>


<li>

• Building APIs and integrations

</li>


<li>

• Improving UI performance

</li>


<li>

• Working with React + backend systems

</li>


</ul>


</motion.div>


</div>


</div>


</section>

)

}