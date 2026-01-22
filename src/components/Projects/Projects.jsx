import React, { useState, useEffect, useRef } from "react";
import projectPic from "../../assets/projectPic.jpg";
import recruitmentPlatform from "../../assets/recruitmentPlatform.png";
import portfolio from "../../assets/Portfolio.png";
import eventure from "../../assets/eventure.jpg";
import horizon from "../../assets/horizon.png";
import projectSend from "../../assets/projectSend.svg";
import "@fontsource/inter/400.css";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Recruitment Platform",
    description:
      "Node.js,Express,Prisma,PostgreSQL,AWS-S3,Cloudinary,Swagger-Docs",
    image: recruitmentPlatform,
    githubUrl: "https://github.com/AbhinavG786/RecruitmentPlatformV2",
  },
  {
    title: "Horizon",
    description: "Node.js,Mongoose,MongoDB,Socket-IO,Passport.js",
    image: horizon,
    githubUrl: "https://github.com/AbhinavG786/Horizon",
  },
  {
    title: "Cartless",
    description: "Node.js,Express,Mongoose,Prisma-ORM,PostgreSQL,Passport.js",
    image: projectPic,
    githubUrl: "https://github.com/AbhinavG786/Cartless",
  },
  {
    title: "Eventure",
    description:
      "Node.js,TypeScript,TypeORM,PostgreSQL,Firebase,Redis,ImageKit",
    image: eventure,
    githubUrl: "https://github.com/AbhinavG786/Eventure",
  },
  {
    title: "Portfolio",
    description: "React,TailWindCSS,JavaScript,Framer-Motion,React-Slick",
    image: portfolio,
    githubUrl: "https://github.com/AbhinavG786/Portfolio",
  },
];

function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState([0, 1, 2]);
  const [animatedCards, setAnimatedCards] = useState(new Set());
  const [itemsPerView, setItemsPerView] = useState(3);
  const intervalRef = useRef(null);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1220) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const initial = [];
      for (let i = 0; i < itemsPerView && i < projects.length; i++) {
        initial.push(i);
      }
      setAnimatedCards(new Set(initial));
    }, 100);
    return () => clearTimeout(timer);
  }, [itemsPerView]);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        const maxIndex = projects.length - itemsPerView;

        if (next > maxIndex) {
          setAnimatedCards(new Set());
          const initial = [];
          for (let i = 0; i < itemsPerView && i < projects.length; i++) {
            initial.push(i);
          }
          setTimeout(() => setAnimatedCards(new Set(initial)), 50);
          return 0;
        }

        const newVisible = [];
        for (
          let i = next;
          i < next + itemsPerView && i < projects.length;
          i++
        ) {
          newVisible.push(i);
        }
        setAnimatedCards((prev) => new Set([...prev, ...newVisible]));
        return next;
      });
    }, 3000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [itemsPerView]);

  useEffect(() => {
    const visible = [];
    for (
      let i = currentIndex;
      i < currentIndex + itemsPerView && i < projects.length;
      i++
    ) {
      visible.push(i);
    }
    setVisibleCards(visible);
  }, [currentIndex, itemsPerView]);

  return (
    <section id="Projects" className="md:mt-56 mt-30">
      <div className="flex justify-center items-center flex-col">
        <div className="md:ml-0 ml-7 text-neutral-600 md:text-5xl text-2xl font-extrabold font-['Inter'] dark:text-white">
          Projects
        </div>
        <span className="md:ml-0 ml-7 bg-gradient-to-r from-[#4FC3F7] to-[#484E53] bg-clip-text justify-start text-sm font-semibold font-['Inter'] text-transparent">
          Some of my Work
        </span>
      </div>

      <div className="hidden md:block mt-20 mb-20 overflow-hidden">
        <div className="relative w-full max-w-7xl mx-auto">
          <motion.div
            className="flex gap-8"
            animate={{ x: -currentIndex * 432 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            {projects.map((project, index) => {
              const isVisible = visibleCards.includes(index);
              const shouldAnimate = animatedCards.has(index);
              const positionInView = visibleCards.indexOf(index);

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={
                    shouldAnimate && isVisible
                      ? {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: {
                            duration: 0.6,
                            delay:
                              positionInView >= 0 ? positionInView * 0.2 : 0,
                            ease: "easeOut",
                          },
                        }
                      : { opacity: 0, y: 50, scale: 0.9 }
                  }
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="flex-shrink-0 w-96"
                >
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex flex-col gap-8 cursor-pointer"
                  >
                    <img
                      className="self-stretch h-48 rounded-2xl"
                      src={project.image}
                      alt={project.title}
                    />
                    <div className="self-stretch inline-flex justify-between items-end">
                      <div className="inline-flex flex-col justify-center items-start gap-4">
                        <div className="w-72 justify-start text-left text-neutral-600 text-xl font-bold font-['Inter'] leading-loose dark:text-[#C1C1C1]">
                          {project.title}
                        </div>
                        <div className="w-78 justify-start text-left tracking-wider text-neutral-600 text-sm font-medium font-['Inter'] leading-tight break-words dark:text-[#A9A9A9]">
                          {project.description}
                        </div>
                      </div>
                      <button className="p-2 bg-sky-400 rounded-[64.97px] flex justify-center items-center gap-2.5 max-[375px]:hidden">
                        <img src={projectSend} alt="send" />
                      </button>
                    </div>
                  </a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <div className="block md:hidden mt-20 mb-20 overflow-hidden">
        <div className="relative w-full px-8">
          <motion.div
            className="flex"
            animate={{
              x:
                -currentIndex *
                (typeof window !== "undefined" ? window.innerWidth - 64 : 300),
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            {projects.map((project, index) => {
              const isVisible = index === currentIndex;
              const shouldAnimate = animatedCards.has(index);

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={
                    shouldAnimate && isVisible
                      ? {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: {
                            duration: 0.6,
                            ease: "easeOut",
                          },
                        }
                      : { opacity: 0, y: 50, scale: 0.9 }
                  }
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="flex-shrink-0 w-86"
                  style={{
                    width:
                      typeof window !== "undefined"
                        ? `${window.innerWidth - 64}px`
                        : "300px",
                  }}
                >
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex flex-col gap-8 cursor-pointer"
                  >
                    <img
                      className="self-stretch h-48 rounded-2xl"
                      src={project.image}
                      alt={project.title}
                    />
                    <div className="self-stretch inline-flex justify-between items-end">
                      <div className="inline-flex flex-col justify-center items-start gap-4">
                        <div className="w-72 justify-start text-left text-neutral-600 text-xl font-bold font-['Inter'] leading-loose dark:text-[#C1C1C1]">
                          {project.title}
                        </div>
                        <div className="w-78 justify-start text-left tracking-wider text-neutral-600 text-sm font-medium font-['Inter'] leading-tight break-words dark:text-[#A9A9A9]">
                          {project.description}
                        </div>
                      </div>
                      <button className="p-2 bg-sky-400 rounded-[64.97px] flex justify-center items-center gap-2.5 max-[375px]:hidden">
                        <img src={projectSend} alt="send" />
                      </button>
                    </div>
                  </a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <div className="flex justify-center">
        <a
          className="w-52 h-14 p-2.5 ml-0 rounded-[50px] outline-1 outline-offset-[-1px] outline-neutral-600 gap-2.5 dark:outline-sky-400 dark:hover:bg-sky-400 hover:bg-neutral-200"
          href="https://github.com/AbhinavG786"
          target="_blank"
          rel="noreferrer"
        >
          <label className="flex justify-center text-neutral-600 text-xl font-normal font-['Inter'] leading-loose dark:text-white">
            View all
          </label>
        </a>
      </div>
    </section>
  );
}

export default Projects;
