import React from "react";
import cardPic from "../../assets/CardPic.svg";
import cardPhoto from "../../assets/CardPhoto.svg";
import "@fontsource/inter/600.css";

function Service() {
  return (
    <div className="justify-start mt-[220px] text-neutral-600 text-5xl font-extrabold font-['Inter']">
      What I do
      <div className="justify-start mb-[80px] text-sky-400 text-sm font-semibold font-['Inter']">
        <span className="bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text text-transparent">
          My Services
        </span>
      </div>
      <div className="inline-flex">
        <div className="w-72 h-72  rounded-[10px] border border-white bg-gradient-to-br from-[#ECF4FF] via-[#EBF3FF] to-[#E4ECFA]">
          <div className=" mt-[30px] ml-[26px] bg-sky-200 rounded-lg inline-flex justify-start items-start transform -translate-x-28 gap-2.5 overflow-hidden">
            <div className="w-10 h-10 relative overflow-hidden">
              <div className="w-6 h-5 left-[8px] top-[8px] absolute">
                <img src={cardPic} alt="Card" className="" />
              </div>
            </div>
          </div>
          <div className="w-64 inline-flex flex-col justify-start items-start transform -translate-y-3 gap-5">
            <div className="w-60 text-left px-2 text-neutral-600 text-base font-semibold font-['Inter'] leading-tight">
              Engaging UI/UX Design
            </div>
            <div className="w-60 h-32 px-2 tracking-wide text-left items-center justify-start text-blue-950 text-sm font-normal font-['Inter'] leading-tight">
              From concept to interface, I craft responsive, visually engaging,
              and intuitive web apps. Using frameworks like React & Tailwind
              CSS, I ensure your site delivers seamless experiences across
              devices.
              <br />
            </div>
          </div>
        </div>
        <div className="w-72 h-72 ml-[28px] rounded-[10px] border border-white bg-gradient-to-br from-[#ECF4FF] via-[#EBF3FF] to-[#E4ECFA]">
          <div className=" mt-[30px] ml-[26px] bg-sky-200 rounded-lg inline-flex justify-start items-start transform -translate-x-28 gap-2.5 overflow-hidden">
            <div className="w-10 h-10 relative overflow-hidden">
              <div className="w-6 h-5 left-[8px] top-[8px] absolute">
                <img src={cardPic} alt="Card" />
              </div>
            </div>
          </div>
          <div className="w-64 inline-flex flex-col justify-start items-start transform -translate-y-3 gap-5">
            <div className="w-60 px-2 text-left text-neutral-600 text-base font-semibold font-['Inter'] leading-tight">
              Robust Backend Systems
            </div>
            <div className="w-60 h-32 px-2 tracking-wide text-left items-center justify-start text-blue-950 text-sm font-normal font-['Inter'] leading-tight">
              I build robust, secure, and scalable backend systems using
              Node.js, Express, and databases like MongoDB and PostgreSQL ,
              ensuring smooth performance, reliable APIs, and efficient data
              handling.
              <br />
            </div>
          </div>
        </div>
        <div className="w-72 h-72 ml-[28px] rounded-[10px] border border-white bg-gradient-to-br from-[#ECF4FF] via-[#EBF3FF] to-[#E4ECFA]">
          <div className=" mt-[30px] ml-[26px] bg-sky-200 rounded-lg inline-flex justify-start items-start transform -translate-x-28 gap-2.5 overflow-hidden">
            <div className="w-10 h-10 relative overflow-hidden">
              <div className="w-6 h-5 left-[8px] top-[8px] absolute">
                <img src={cardPic} alt="Card" className="" />
              </div>
            </div>
          </div>
          <div className="w-64 inline-flex flex-col justify-start items-start transform -translate-y-3 gap-5">
            <div className="w-60 px-2 text-left justify-start text-neutral-600 text-base font-semibold font-['Inter'] leading-tight">
              Efficient Data Management
            </div>
            <div className="w-60 h-32 px-2 tracking-wide text-left items-center justify-start text-blue-950 text-sm font-normal font-['Inter'] leading-tight">
              I architect, optimize, and secure relational and NoSQL databases,
              ensuring fast queries, scalable structures, and dependable
              performance to keep data accessible, reliable, and well-organized
              at all times.
              <br />
            </div>
          </div>
        </div>
      </div>
      <div className="inline-flex mt-7">
        <div className="w-152 h-72  rounded-[10px] border border-white bg-gradient-to-br from-[#ECF4FF] via-[#EBF3FF] to-[#E4ECFA]">
          <div className=" mt-[30px] bg-sky-200 rounded-lg inline-flex  transform -translate-x-33 gap-2.5 overflow-hidden">
            <div className="w-10 h-10 relative overflow-hidden">
              <div className="w-6 h-5 left-[8px] top-[8px] absolute">
                <img src={cardPic} alt="Card" />
              </div>
            </div>
          </div>
          <div className="w-64 inline-flex flex-col transform -translate-x-43 translate-y-10 gap-5">
            <div className="w-60 text-left  text-neutral-600 text-base font-semibold font-['Inter'] leading-tight">
              Cloud & DevOps Excellence
            </div>
            <div className="w-75 h-32 transform -translate-x-0 tracking-wide text-left items-center justify-start text-blue-950 text-sm font-normal font-['Inter'] leading-tight">
              I streamline deployment with Docker and Kubernetes, leveraging AWS
              for scalable, secure, and high-performance environments—ensuring
              smooth CI/CD workflows, reliable application delivery, and
              consistent uptime.
              <br />
            </div>
          </div>
          <img
            className="w-60 h-56 rounded-[10px] transform translate-x-85 -translate-y-48"
            src={cardPhoto}
          />
        </div>
        <div className="w-72 h-72 ml-[28px] rounded-[10px] border border-white bg-gradient-to-br from-[#ECF4FF] via-[#EBF3FF] to-[#E4ECFA]">
          <div className=" mt-[30px] ml-[26px] bg-sky-200 rounded-lg inline-flex justify-start items-start transform -translate-x-28 gap-2.5 overflow-hidden">
            <div className="w-10 h-10 relative overflow-hidden">
              <div className="w-6 h-5 left-[8px] top-[8px] absolute">
                <img src={cardPic} alt="Card" />
              </div>
            </div>
          </div>
          <div className="w-64 inline-flex flex-col justify-start items-start transform -translate-y-3 gap-5">
            <div className="w-60 text-left px-2 text-neutral-600 text-base font-semibold font-['Inter'] leading-tight">
              Performance & Security
            </div>
            <div className="w-60 h-32 px-2 tracking-wide text-left items-center justify-start text-blue-950 text-sm font-normal font-['Inter'] leading-tight">
              I fine-tune applications for speed, efficiency, and stability
              while implementing strong security measures, protecting user data,
              and ensuring a reliable, safe digital experience for all users.
              <br />
            </div>
          </div>
        </div>
      </div>
    </div>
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

