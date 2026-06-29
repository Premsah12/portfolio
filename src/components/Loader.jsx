import { motion } from "framer-motion";

export default function Loader() {
  return (

    <motion.div

      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}

      className="
      fixed
      inset-0
      bg-white
      flex
      justify-center
      items-center
      z-[999]
      "

    >

      <div className="text-center">


        <motion.h1

          initial={{ opacity: 0 }}

          animate={{ opacity: 1 }}

          transition={{
            duration: 1
          }}

          className="
          text-5xl
          font-bold
          mb-8
          "

        >

          Prem<span className="text-blue-600">.</span>

        </motion.h1>




        <motion.div

          animate={{
            rotate: 360
          }}

          transition={{
            repeat: Infinity,
            duration: 1,
            ease: "linear"
          }}

          className="
          w-14
          h-14
          border-4
          border-blue-600
          border-t-transparent
          rounded-full
          mx-auto
          "

        />


      </div>


    </motion.div>

  );
}