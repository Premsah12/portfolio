import resume from "../assets/resume.pdf";
import { FaDownload } from "react-icons/fa";

export default function Resume() {
  return (

    <section
      id="resume"
      className="py-28 px-6 bg-white"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-6">

          Resume

        </h2>


        <p className="text-center text-gray-600 mb-12">

          View or download my latest resume

        </p>



        <div className="shadow-xl rounded-3xl overflow-hidden">

          <iframe

            src={resume}

            title="Resume"

            className="
            w-full
            h-[700px]
            border-0
            "

          />

        </div>




        <div className="flex justify-center mt-10">


          <a

            href={resume}

            download

            className="
            flex
            items-center
            gap-3
            bg-blue-600
            text-white
            px-8
            py-4
            rounded-full
            hover:scale-105
            transition
            "

          >

            <FaDownload />

            Download Resume


          </a>

        </div>


      </div>


    </section>

  );
}