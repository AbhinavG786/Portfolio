import React from "react";
import cardPic from "../../assets/CardPic.svg";
import cardPhoto from "../../assets/CardPhoto.svg";
import "@fontsource/inter/600.css";
import { div, section } from "framer-motion/client";

function Service() {
  return (
    <section id="Services" className="lg:mt-55 mt-30 flex flex-col justify-center items-center">
    <div className="justify-start  text-neutral-600 lg:text-5xl text-2xl font-extrabold font-['Inter'] dark:text-white">
      What I do
      <div className="justify-start mb-20 text-sky-400 text-sm font-semibold font-['Inter']">
        <span className="lg:ml-18 ml-4 bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text text-transparent">
          My Services
        </span>
      </div>
      </div>
      <div className="flex flex-col justify-center">
      <div className="lg:inline-flex inline-grid lg:ml-0 ml-2 gap-5">
        <div className="w-72 h-72 relative rounded-[10px] border border-white bg-gradient-to-br from-[#ECF4FF] via-[#EBF3FF] to-[#E4ECFA] dark:border-[#2B2B2B] dark:bg-gradient-to-br dark:from-[#272727] dark:via-[#1C1C1C_50] dark:to-[#050505] ">
          <div className="absolute mt-8 ml-6 bg-sky-200 rounded-lg  overflow-hidden dark:bg-[#F5F8FF]">
            <div className="w-10 h-10 relative overflow-hidden">
              <div className="w-6 h-5 left-2 top-2 absolute"> 
                <img src={cardPic} alt="Card" className="" />
              </div>
            </div>
          </div>
          <div className="w-64 mt-24 inline-flex flex-col gap-5">
            <div className="w-60 text-left px-2 ml-4 text-neutral-600 text-base font-semibold font-['Inter'] leading-tight dark:text-white">
              Engaging UI/UX Design
            </div>
            <div className="w-60 h-32 px-2 ml-4 tracking-wide text-left items-center justify-start text-blue-950 text-sm font-normal font-['Inter'] leading-tight dark:text-[#E1E1E1]">
              From concept to interface, I craft responsive, visually engaging,
              and intuitive web apps. Using frameworks like React & Tailwind
              CSS, I ensure your site delivers seamless experiences across
              devices.
              <br />
            </div>
          </div>
        </div>
        <div className="w-72 h-72 lg:ml-7 relative rounded-[10px] border border-white bg-gradient-to-br from-[#ECF4FF] via-[#EBF3FF] to-[#E4ECFA] dark:border-[#2B2B2B] dark:bg-gradient-to-br dark:from-[#272727] dark:via-[#1C1C1C_50] dark:to-[#050505]">
          <div className=" absolute mt-8 ml-6 bg-sky-200 rounded-lg  overflow-hidden dark:bg-[#F5F8FF]">
            <div className="w-10 h-10 relative overflow-hidden">
              <div className="w-6 h-5 left-2 top-2 absolute">
                <img src={cardPic} alt="Card" />
              </div>
            </div>
          </div>
          <div className="w-64 mt-24 inline-flex flex-col gap-5">
            <div className="w-60 px-2 ml-4 text-left text-neutral-600 text-base font-semibold font-['Inter'] leading-tight dark:text-white">
              Robust Backend Systems
            </div>
            <div className="w-60 h-32 px-2 ml-4 tracking-wide text-left items-center justify-start text-blue-950 text-sm font-normal font-['Inter'] leading-tight dark:text-[#E1E1E1]">
              I build robust, secure, and scalable backend systems using
              Node.js, Express, and databases like MongoDB and PostgreSQL ,
              ensuring smooth performance, reliable APIs, and efficient data
              handling.
              <br />
            </div>
          </div>
        </div>
        <div className="w-72 h-72 lg:ml-7 relative rounded-[10px] border border-white bg-gradient-to-br from-[#ECF4FF] via-[#EBF3FF] to-[#E4ECFA] dark:border-[#2B2B2B] dark:bg-gradient-to-br dark:from-[#272727] dark:via-[#1C1C1C_50] dark:to-[#050505]">
          <div className="absolute mt-8 ml-6 bg-sky-200 rounded-lg overflow-hidden dark:bg-[#F5F8FF]">
            <div className="w-10 h-10 relative overflow-hidden">
              <div className="w-6 h-5 left-2 top-2 absolute">
                <img src={cardPic} alt="Card" className="" />
              </div>
            </div>
          </div>
          <div className="w-64 mt-24 inline-flex flex-col gap-5">
            <div className="w-60 px-2 ml-4 text-left  text-neutral-600 text-base font-semibold font-['Inter'] leading-tight dark:text-white">
              Efficient Data Management
            </div>
            <div className="w-60 h-32 px-2 ml-4 tracking-wide text-left items-center justify-start text-blue-950 text-sm font-normal font-['Inter'] leading-tight dark:text-[#E1E1E1]">
              I architect, optimize, and secure relational and NoSQL databases,
              ensuring fast queries, scalable structures, and dependable
              performance to keep data accessible, reliable, and well-organized
              at all times.
              <br />
            </div>
          </div>
        </div>
      </div>
      <div className="lg:inline-flex inline-grid lg:mt-7 mt-5 lg:ml-0 ml-2 gap-5 ">
        <div className="lg:w-156 lg:h-72 w-72 h-136 lg:flex flex-wrap flex flex-col relative rounded-[10px] border border-white bg-gradient-to-br from-[#ECF4FF] via-[#EBF3FF] to-[#E4ECFA] dark:border-[#2B2B2B] dark:bg-gradient-to-br dark:from-[#272727] dark:via-[#1C1C1C_50] dark:to-[#050505]">
          <div className="absolute mt-8 ml-6 bg-sky-200 rounded-lg overflow-hidden dark:bg-[#F5F8FF]">
            <div className="w-10 h-10 relative overflow-hidden">
              <div className="w-6 h-5 left-2 top-2 absolute">
                <img src={cardPic} alt="Card" />
              </div>
            </div>
          </div>
          <div className="w-72 mt-24 ml-6 flex flex-col gap-5">
            <div className="w-60 text-left  text-neutral-600 text-base font-semibold font-['Inter'] leading-tight dark:text-white">
              Cloud & DevOps Excellence
            </div>
            <div className="lg:w-75 lg:h-32 w-62 h-30 tracking-wide text-left items-center justify-start text-blue-950 text-sm font-normal font-['Inter'] leading-tight dark:text-[#E1E1E1]">
              I streamline deployment with Docker and Kubernetes, leveraging AWS
              for scalable, secure, and high-performance environments—ensuring
              smooth CI/CD workflows, reliable application delivery, and
              consistent uptime.
              <br />
            </div>
          </div>
          <div className="mt-8 ml-6">
          <img
            className="w-60 h-56 rounded-[10px] "
            src={cardPhoto}
          />
          </div>
        </div>
        <div className="w-72 h-72 lg:ml-7 relative rounded-[10px] border border-white bg-gradient-to-br from-[#ECF4FF] via-[#EBF3FF] to-[#E4ECFA] dark:border-[#2B2B2B] dark:bg-gradient-to-br dark:from-[#272727] dark:via-[#1C1C1C_50] dark:to-[#050505]">
          <div className=" mt-8 ml-6 absolute bg-sky-200 rounded-lg overflow-hidden dark:bg-[#F5F8FF]">
            <div className="w-10 h-10 relative overflow-hidden">
              <div className="w-6 h-5 left-2 top-2 absolute">
                <img src={cardPic} alt="Card" />
              </div>
            </div>
          </div>
          <div className="w-64 mt-24 inline-flex flex-col gap-5">
            <div className="w-60 text-left px-2 ml-4 text-neutral-600 text-base font-semibold font-['Inter'] leading-tight dark:text-white">
              Performance & Security
            </div>
            <div className="w-60 h-32 px-2 ml-4 tracking-wide text-left items-center justify-start text-blue-950 text-sm font-normal font-['Inter'] leading-tight dark:text-[#E1E1E1]">
              I fine-tune applications for speed, efficiency, and stability
              while implementing strong security measures, protecting user data,
              and ensuring a reliable, safe digital experience for all users.
              <br />
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

export default Service;

// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";


// const projects = [
//   {
//     title: "AI Chatbot",
//     description: "Built with NLP to automate customer support and enhance engagement.",
//     image: "/images/chatbot.jpg"
//   },
//   {
//     title: "Data Analytics Dashboard",
//     description: "Visualizes KPIs and trends using D3.js and React.",
//     image: "/images/dashboard.jpg"
//   },
//   {
//     title: "E-Commerce Platform",
//     description: "Full-stack app with Stripe integration and real-time inventory tracking.",
//     image: "/images/ecommerce.jpg"
//   },
//   {
//     title: "AI Chatbot",
//     description: "Built with NLP to automate customer support and enhance engagement.",
//     image: "/images/chatbot.jpg"
//   },
//   {
//     title: "Data Analytics Dashboard",
//     description: "Visualizes KPIs and trends using D3.js and React.",
//     image: "/images/dashboard.jpg"
//   },
//   {
//     title: "E-Commerce Platform",
//     description: "Full-stack app with Stripe integration and real-time inventory tracking.",
//     image: "/images/ecommerce.jpg"
//   },
// ];

// export default function Service() {
//   const settings = {
//     dots: true,           // Pagination dots
//     infinite: true,       // Loop carousel
//     speed: 500,           // Transition speed
//     slidesToShow: 3,      // Number of slides visible
//     slidesToScroll: 1,    // Slides moved per scroll
//     responsive: [
//       {
//         breakpoint: 1024, // For tablets/laptops
//         settings: { slidesToShow: 2 }
//       },
//       {
//         breakpoint: 600,  // For mobile
//         settings: { slidesToShow: 1 }
//       }
//     ]
//   };

//   return (
//     <div className="max-w-6xl mx-auto py-8">
//       <h2 className="text-2xl font-bold mb-6">My Projects</h2>
//       <Slider {...settings}>
//         {projects.map((project, index) => (
//           <div key={index} className="px-3">
//             <div className="bg-white shadow-lg rounded-lg overflow-hidden">
//               <img
//                 src={project.image}
//                 alt={project.title}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="p-4">
//                 <h3 className="text-lg font-semibold">{project.title}</h3>
//                 <p className="text-gray-600 text-sm mt-2">{project.description}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// }

