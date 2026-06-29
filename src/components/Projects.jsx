import {
    useRef,
    useEffect
    }
    from "react";
    
    import gsap from "gsap";
    import { ScrollTrigger } from "gsap/ScrollTrigger";
    
    import {
    FaGithub,
    FaExternalLinkAlt
    }
    from "react-icons/fa";
    
    gsap.registerPlugin(
    ScrollTrigger
    );
    
    
    
    const projects=[
    
    {
    
    title:
    "3D Solar System",
    
    desc:
    "Interactive planetary simulation",
    
    tech:
    "Three.js",
    
    github:
    "https://github.com/Premsah12",
    
    video:
    "/videos/solar.mp4",
    
    color:
    "from-blue-500 to-cyan-500"
    
    },
    
    
    
    {
    
    title:
    "Chat App",
    
    desc:
    "Realtime messaging app",
    
    tech:
    "React + Node",
    
    github:
    "https://github.com/Premsah12",
    
    video:
    "/videos/chat.mp4",
    
    color:
    "from-purple-500 to-pink-500"
    
    }
    
    ];
    
    
    
    export default function Projects(){
    
    const sectionRef=
    useRef();
    
    
    
    useEffect(()=>{
    
    
    gsap.fromTo(
    
    ".project-card",
    
    {
    
    y:150,
    
    opacity:0
    
    },
    
    
    {
    
    y:0,
    
    opacity:1,
    
    duration:1.2,
    
    stagger:.3,
    
    scrollTrigger:{
    
    trigger:
    sectionRef.current,
    
    start:
    "top center",
    
    end:
    "bottom center",
    
    scrub:1
    
    }
    
    }
    
    
    )
    
    
    
    },[])
    
    
    
    
    
    return(
    
    <section
    
    ref={sectionRef}
    
    className="
    bg-slate-50
    py-32
    "
    
    >
    
    
    <h1
    
    className="
    text-6xl
    font-bold
    text-center
    mb-24
    "
    
    >
    
    Projects
    
    </h1>
    
    
    
    
    
    {
    
    projects.map((project,index)=>(
    
    
    <div
    
    key={index}
    
    className="
    project-card
    
    h-screen
    
    sticky
    
    top-24
    
    max-w-6xl
    
    mx-auto
    
    "
    
    >
    
    
    
    <div
    
    className={
    
    `
    
    relative
    
    rounded-[50px]
    
    overflow-hidden
    
    bg-gradient-to-br
    
    ${project.color}
    
    p-14
    
    text-white
    
    `
    
    }
    
    >
    
    
    
    
    {/* VIDEO */}
    
    
    <video
    
    autoPlay
    
    muted
    
    loop
    
    playsInline
    
    
    className="
    absolute
    
    top-0
    
    left-0
    
    w-full
    
    h-full
    
    object-cover
    
    opacity-20
    "
    
    >
    
    
    <source
    
    src={project.video}
    
    />
    
    </video>
    
    
    
    
    
    
    
    {/* Mouse Glow */}
    
    
    <div
    
    className="
    absolute
    
    w-[300px]
    h-[300px]
    
    bg-white/10
    
    rounded-full
    
    blur-[120px]
    
    pointer-events-none
    
    animate-pulse
    
    "
    
    />
    
    
    
    
    
    
    
    
    <div className="relative z-10">
    
    
    <h2
    
    className="
    text-6xl
    font-bold
    "
    
    >
    
    {project.title}
    
    </h2>
    
    
    
    <p
    
    className="
    mt-8
    text-xl
    "
    
    >
    
    {project.desc}
    
    </p>
    
    
    
    <p
    
    className="
    mt-4
    "
    
    >
    
    {project.tech}
    
    </p>
    
    
    
    
    
    <div className="flex gap-8 mt-10">
    
    
    <a
    
    href={project.github}
    
    target="_blank"
    
    >
    
    <FaGithub
    size={30}
    />
    
    </a>
    
    
    
    
    <FaExternalLinkAlt
    size={30}
    />
    
    
    </div>
    
    
    
    </div>
    
    
    </div>
    
    
    </div>
    
    
    ))
    
    }
    
    
    
    </section>
    
    )
    
    }