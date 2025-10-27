import React from "react";
import projectPic from "../../assets/projectPic.jpg";
import recruitmentPlatform from "../../assets/recruitmentPlatform.png";
import portfolio from "../../assets/portfolio.png";
import eventure from "../../assets/eventure.jpg";
import horizon from "../../assets/horizon.png";
import projectSend from "../../assets/projectSend.svg";
import "@fontsource/inter/400.css";

import { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import { motion, AnimatePresence } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const projects = [
  {
    title: "Recruitment Platform",
    description:
      "Node.js,Express,Prisma,PostgreSQL,AWS-S3,Cloudinary,Swagger-Docs",
    image: recruitmentPlatform,
  },
  {
    title: "Horizon",
    description: "Node.js,Mongoose,MongoDB,Socket-IO,Passport.js",
    image: horizon,
  },
  {
    title: "Cartless",
    description: "Node.js,Express,Mongoose,Prisma-ORM,PostgreSQL,Passport.js",
    image: projectPic,
  },
  {
    title: "Eventure",
    description:
      "Node.js,TypeScript,TypeORM,PostgreSQL,Firebase,Redis,ImageKit",
    image: eventure,
  },
  {
    title: "Portfolio",
    description: "React,TailWindCSS,JavaScript,Framer-Motion,React-Slick",
    image: portfolio,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9, rotate: 2 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.6,
      //   delay: i * 0.15,
      ease: "easeOut",
    },
  }),
  hover: { scale: 1.03, y: -5, boxShadow: "0px 8px 24px rgba(0,0,0,0.1)" },
};

function Projects() {
  const sliderRef = useRef(null);
  //   const [currentSlide, setCurrentSlide] = useState(0);
  //   const [resetKey, setResetKey] = useState(0);
  const [isRewinding, setIsRewinding] = useState(false);
  const [animationCycle, setAnimationCycle] = useState(0);

  const slidesToShow = 3; // adjust
  const totalSlides = projects.length;

  //   useEffect(() => {
  //     if (currentSlide >= totalSlides - slidesToShow) {
  //       // Reached last slide
  //       const timer = setTimeout(() => {
  //         sliderRef.current.slickGoTo(0); // Smoothly go back to start
  //          setResetKey((prev) => prev + 1); // Force re-render for animation
  //       }, 2000); // wait 2s at the end
  //       return () => clearTimeout(timer);
  //     }
  //   }, [currentSlide, totalSlides, slidesToShow]);

  const settings = {
    infinite: false,
    adaptiveHeight: false,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: !isRewinding,
    autoplaySpeed: 3000,
    swipeToSlide: true,
    lazyLoad: "ondemand",
    arrows: false,
    //    beforeChange: (_, next) => setCurrentSlide(next),
    beforeChange: (current, next) => {
      const lastVisibleIndex = projects.length - slidesToShow;
      if (next === lastVisibleIndex) {
        // Pause autoplay
        setTimeout(() => {
          sliderRef.current.slickGoTo(0, false); // jump without animation
          setAnimationCycle((prev) => prev + 1); // restart animations
        }, 2500); // small pause at the end
      }
    },
    responsive: [
      // {breakpoint: 1800, settings: { slidesToShow: 3 } },
      { breakpoint: 1220, settings: { slidesToShow: 2 } },
      { breakpoint: 840, settings: { slidesToShow: 1 } },
    ],
  };

  const rewindToStart = () => {
    let index = projects.length - 3; // last visible group
    const rewindInterval = setInterval(() => {
      index--;
      if (index >= 0) {
        sliderRef.current.slickGoTo(index);
      } else {
        clearInterval(rewindInterval);
        setIsRewinding(false);
        setAnimationCycle((prev) => prev + 1); // force re-render for animations
      }
    }, 800);
  };
  return (
    <section
      id="Projects"
      className="md:mt-56 mt-30 "
    >
      <div className="flex justify-center items-center flex-col">
        <div className="md:ml-0 ml-7 text-neutral-600 md:text-5xl text-2xl font-extrabold font-['Inter'] dark:text-white">
          Projects
        </div>
        <span className="md:ml-0 ml-7 bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text justify-start text-sm font-semibold font-['Inter'] text-transparent">
          Some of my Work
        </span>
      </div>
      <div className="mt-20 mb-20 md:ml-15 sm:ml-[25vw] ml-[5vw]">
        <Slider {...settings} ref={sliderRef}>
          {projects.map((p, index) => (
            <div key={index} className="sm:w-96 w-86 gap-8">
              {/* <AnimatePresence mode="wait"> */}
              <motion.div
                key={`${index}-${animationCycle}`}
                // key={index}
                //    key={`${index}-${resetKey}`} // <-- change key so animation restarts
                // initial={{ opacity: 0, y: 30 }}
                // whileInView={{ opacity: 1, y: 0 }}
                // viewport={{ once: true, amount: 0.2 }} // only triggers once, 20% visible
                // transition={{ duration: 0.6, delay: index * 0.1 }}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                whileHover="hover"
                // animate={{ opacity: 1, y: 0 }}
                animate="visible"
                //   transition={{ duration: 0.6 }}

                // className="rounded-xl overflow-hidden shadow-sm transition-all"
              >
                <div className="sm:w-96 w-86 inline-flex flex-col gap-8">
                  <img
                    className="self-stretch h-48 rounded-2xl"
                    src={p.image}
                    alt="nothing"
                  />
                  <div className="self-stretch inline-flex justify-between items-end">
                    <div className="inline-flex flex-col justify-center items-start gap-4">
                      <div className="w-72 justify-start text-left text-neutral-600 text-xl font-bold font-['Inter'] leading-loose dark:text-[#C1C1C1]">
                        {p.title}
                      </div>
                      <div className="w-78 justify-start text-left tracking-wider text-neutral-600 text-sm font-medium font-['Inter'] leading-tight break-words dark:text-[#A9A9A9] ">
                        {p.description}
                      </div>
                    </div>
                    <button className="p-2 bg-sky-400 rounded-[64.97px] flex justify-center items-center gap-2.5 ">
                      <img src={projectSend} alt="send" />
                    </button>
                  </div>
                </div>
                {/* <div className="w-96 flex flex-col gap-8 h-full">
  <img className="self-stretch h-48 " src={p.image} alt="project" />
  <div className="flex-1 flex justify-between items-end">
    <div className="flex flex-col justify-center items-start gap-4">
      <div className="w-72 text-left text-neutral-600 text-xl font-bold font-['Inter'] leading-loose">
        {p.title}
      </div>
      <div className="w-78 text-left tracking-wider text-neutral-600 text-sm font-medium font-['Inter'] leading-tight break-words">
        {p.description}
      </div>
    </div>
    <div className="p-2 bg-sky-400 rounded-[64.97px] flex justify-center items-center gap-2.5">
      <img src={projectSend} alt="send" />
    </div>
  </div>
</div> */}
              </motion.div>
              {/* </AnimatePresence> */}
            </div>
          ))}
        </Slider>
      </div>
      <div className="flex justify-center ">
      <a className="w-52 h-14 p-2.5 ml-0 rounded-[50px] outline-1 outline-offset-[-1px] outline-neutral-600 gap-2.5 dark:outline-sky-400  dark:hover:bg-sky-400 hover:bg-neutral-200 " href="https://github.com/AbhinavG786" target="_blank">
        <label className="flex justify-center text-neutral-600 text-xl font-normal font-['Inter'] leading-loose dark:text-white">
          View all
        </label>
      </a>
      </div>
    </section>
  );
}

export default Projects;

{
  /* <div className="inline-flex mt-10 mb-20 justify-center items-center gap-14">
    <div className="w-48 h-14 p-2.5 bg-neutral-600 rounded-[50px] flex justify-center items-center gap-2.5">
        <div className="justify-start text-neutral-100 text-base font-normal font-['Inter'] leading-normal">Machine learning</div>
    </div>
    <div className="w-36 h-14 p-2.5 rounded-[50px]  outline-1 outline-offset-[-1px] outline-neutral-600 flex justify-center items-center gap-2.5">
        <div className="justify-start text-neutral-600 text-base font-normal font-['Inter'] leading-normal">Sql</div>
    </div>
    <div className="w-32 h-14 p-2.5 rounded-[50px]  outline-1 outline-offset-[-1px] outline-neutral-600 flex justify-center items-center gap-2.5">
        <div className="justify-start text-neutral-600 text-base font-normal font-['Inter'] leading-normal">Power BI</div>
    </div>
    <div className="w-32 h-14 p-2.5 rounded-[50px]  outline-1 outline-offset-[-1px] outline-neutral-600 flex justify-center items-center gap-2.5">
        <div className="justify-start text-neutral-600 text-base font-normal font-['Inter'] leading-normal">AI/LLMs</div>
    </div>
    <div className="w-56 h-14 p-2.5 rounded-[50px]  outline-1 outline-offset-[-1px] outline-neutral-600 flex justify-center items-center gap-2.5">
        <div className="justify-start text-neutral-600 text-base font-normal font-['Inter'] leading-normal">Spatial Data Science</div>
    </div>
</div> */
}
