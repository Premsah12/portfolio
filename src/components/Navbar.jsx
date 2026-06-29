import {
    FaGithub,
    FaLinkedin
    }
    
    from "react-icons/fa";
    
    
    
    export default function Navbar(){
    
    return(
    
    <nav
    className="fixed w-full top-0 bg-white/80 backdrop-blur z-50"
    >
    
    <div className="max-w-7xl mx-auto p-6 flex justify-between">
    
    
    <h1 className="font-bold text-2xl">
    
    Prem.
    
    </h1>
    
    
    
    <div className="hidden md:flex gap-8">
    
    <a href="#about">
    
    About
    
    </a>
    
    
    <a href="#projects">
    
    Projects
    
    </a>
    
    
    <a href="#contact">
    
    Contact
    
    </a>
    
    </div>
    
    
    
    <div className="flex gap-4">
    
    
    <a href="https://github.com/Premsah12">
    
    <FaGithub/>
    
    </a>
    
    
    <a href="https://linkedin.com">
    
    <FaLinkedin/>
    
    </a>
    
    </div>
    
    
    </div>
    
    </nav>
    
    )
    
    }
