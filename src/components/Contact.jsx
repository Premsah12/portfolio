import { motion } from "framer-motion";
import {
FaGithub,
FaLinkedin,
FaEnvelope
} from "react-icons/fa";

export default function Contact(){

return(

<section
id="contact"
className="py-28 px-6 bg-white"
>

<div className="max-w-5xl mx-auto text-center">


<h2 className="text-5xl font-bold mb-8">

Let's Work Together

</h2>


<p className="text-gray-600 mb-14">

Open for freelance projects, collaborations,
and full time opportunities.

</p>



<div className="grid md:grid-cols-3 gap-8">


<motion.a

whileHover={{scale:1.05}}

href="mailto:prem74884@gmail.com"

className="p-8 rounded-3xl bg-slate-50 shadow"

>

<FaEnvelope
size={35}
className="mx-auto mb-4"
/>


<h3>

Email

</h3>


<p>

prem74884@gmail.com

</p>

</motion.a>





<motion.a

whileHover={{scale:1.05}}

href="https://github.com/Premsah12"

target="_blank"

className="p-8 rounded-3xl bg-slate-50 shadow"

>


<FaGithub

size={35}
className="mx-auto mb-4"

/>


<h3>

GitHub

</h3>

</motion.a>




<motion.a

whileHover={{scale:1.05}}

href="https://www.linkedin.com/in/prem-kumar-sah-9a416a303"

target="_blank"

className="p-8 rounded-3xl bg-slate-50 shadow"

>


<FaLinkedin

size={35}
className="mx-auto mb-4"

/>


<h3>

LinkedIn

</h3>


</motion.a>


</div>


</div>


</section>

)

}