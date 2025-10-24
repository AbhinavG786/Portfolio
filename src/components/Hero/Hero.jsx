import React from "react";
import whitecrisscross from "../../assets/whitecrisscross.svg";
import blackcrisscross from "../../assets/blackcrisscross.svg";
import crisscrossinverted from "../../assets/crisscrossinverted.svg";
import profilePic from "../../assets/profilePic.png";
import realProfilePic from "../../assets/realProfilePic.jpg";
import "@fontsource/poppins/500.css";

function Hero({ dark }) {
   const handleScroll = (sectionId) => {
  const section = document.querySelector(sectionId);
  if (section) {
    const yOffset = -80; // navbar height or any adjustment
    const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
};
  return (
    // <div className="w-[1025px] h-[764px] bg-gradient-to-l from-zinc-900 to-zinc-900/60 rounded-[500px]" >
    <section id="Home" className="relative w-full overflow-x-hidden h-190 mt-9 sm:mx-60 mx-14">
      {/* {dark ? (
                    <img src={blackcrisscross} alt="criss-cross" className="absolute sm:w-256 sm:h-190 w-84 h-140"  />
//                     <svg width="1025" height="764" viewBox="0 0 1025 764" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" className="absolute">
// <rect width="1025" height="764" rx="382" fill="url(#pattern0_1_23)"/>
// <rect width="1025" height="764" rx="382" fill="url(#paint0_linear_1_23)"/>
// <defs>
// <pattern id="pattern0_1_23" patternContentUnits="objectBoundingBox" width="0.0653659" height="0.0811518">
// <use xlink:href="#image0_1_23" transform="scale(0.000487805 0.00065445)"/>
// </pattern>
// <linearGradient id="paint0_linear_1_23" x1="591.5" y1="963" x2="395.06" y2="-162.594" gradientUnits="userSpaceOnUse">
// <stop offset="0.218511" stop-color="#1A1A1A"/>
// <stop offset="0.922752" stop-color="#1A1A1A" stop-opacity="0.65"/>
// </linearGradient>
// <image id="image0_1_23" width="134" height="124" preserveAspectRatio="none" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIYAAAB8CAYAAACscMjuAAAAAXNSR0IArs4c6QAABr5JREFUeF7tnG1LG0sYhnfyq6T0oFQqFqXSlIqi2KKoRFRimj1NJIk1hiSexBdUFBWlilJR2n/oPIedfcnOZk9Pv/fKp+y8z70X9/PMRFQHe3vifRzvI6LEcbzvSjmOo7U234M6r0K8Nt6zNoWmj9dZOVo7TibjdTJFSinVG9YfXgfTRN2CscyzXxgb0nz1xjDjK79WScr4vWWYdYiTySjtrSfoGexPReOHazeL0t5ezL5MO6VMOwnGMfXxcsfxBDB7M6sNNQr27ukSzReMH6wv1KA3R7y/r4/R28ztf3zt/TH9/oFOGaWcZ68smD/sG9+aeRdB+3BAf8rgvYZ6B52MZuHE+92uFIrFaAHWwDz8kQpMZ7OiAOOPfPe/3PSUAaPT0QXXzSAPCoQKhGBIwXUJJXARKWDA2Ot05DNggEVMgcl370Tt7e7K5y9fcAzQiBSYnJgADHjoV8CA0d3dlSKOAR8xBT4YMNptXSyVOJWARqSAAaPTbotbKpFjAEakwPu3bwEDHvoV8MFotcQtl3EMCEk4Rqul3XKZHAMwIgWy4+M4Bjz0K2DAaDebUtrcJJRAiO0Yu82mfAEMsIgpkB0bE9VuNHSpUiHHAI2eYwRgSKlSIZQARqTAuzdvRLV2dnS5WsUxACNSYGJ0VHtgSLlaxTEAowdG4BiAARSWAhOjoyaUAAZg9IPRqNd1pVYjxwCOSIG3nmM063XZrNXIMQCjB8bICGDAQ78C4x4Yje1tXdnaIpRASKTA+OvX2gNDKltbhBLAiINhHAMwgMJSYGx4WKudrS2pbm/jGMARKTA2PCyAARB9CgAGUKQq8ObVK63qtZrU6nVCCZBEChgwtqtVvbWzw3EVMOJgCI4BEH0KjA4NCY4BGGlgaPW1UtFfGw1CCYBEChjHAAyISCpgwNiqVGS70eBUAh+RAiODgxowAKJPgZHBQRwDLvoVeP3XX6Jqm5tSbzYJJRASKeCDUS5LvdUCDMCIFBh++VKrarmsd1otjquAYTtGtVyWHRwDLGIKhI4BGGBhKTD88qWoSqkkjXabHAM44jkGYMBDvwKvXrwADMDoV2AIMMAiTYGhgQGtNl1XNzsdjqswEikwNDAgHhjS7HRIPgHDBqPsurqFY4BFTAHjGGXXlRaOARhJMErForS7XUIJaEQKmOMqYEBEUgETSgADMFLA0IABF30K+KGkUJD2/j45BoDEj6ta/V0oyD+AARbJUwlgwERq8ulubOjOwQFX4vBhH1fdjQ3pHByQYwCGfSXu5vPSOTwEDMCwwSjm87p7eEgoAQz7VFLM56WLY4BF8lQCGDCReioprq9L9+iIHAM+7ByjsL4u+4ABFjEFzJV4YW1N9o+PcQzQsB1jY21NDgADLOzkUyvAgImkAiaUbKyuysHJCaEEPuxQkl9dlUPAAIvkPUZ+ZUUOT09xDNCwHWN9ZUUfnZ5yJQ4Y9q+r67mcPjo7AwzASOQYhBKQSChg/kp8PZeTo7MzcgzwsB1jbXlZjs/PAQMwEmDkcnKMY4BF8reSNcAAiv4cQ6vVpSV9cnHBqQQ87FCyurQkJxcX5BiAYd9jAAZEJBUwx9WVpSU5xTGgI5l8riwuyunlJaEENOwcAzAgIvXvMXKLi3KGY0CH/bO7VrmFBX12dcVxFTTsU8nywoKcX12RYwBGAoz5eX1+fY1jAIadfC7Pz8v59TWOARiAAQO/VsD8L/GlT5/k4ts3HANabMcADIhIvRJf/PhRLm9ucAz4sE8lgAER/+UY+vLmhuMqfNg5Bo4BEamOsTA3p69ub3EM+Ig7hlYLc3NydXtL8gkYdvI5Pzsr13d3gAEYdo4BGBCRkmNoNT87q6/v7sgx4APHgIH//a1E1KeZGfl2f0+OAS22YwAGRKTeY3ycntY337+TY8CHfY8BGBCR7hhTU3Lz8ECOAR92jjE3NaVvHx4IJYDRB4bc4hhgEVPA/ANYHAMmUm8+5yYn5fbxkRwDPgglMPAbN5+zk5P67vGR5BNabMeY+fBB7p+eCCWA0QeGvn96wjEAw775nHn/Xu5//MAxAAMwYOA3kk8cA0xS7zGmsln98PMnOQZ82KFkOpsViYmivSetHa/MSzwkVqu9dlqbKtPHrzTfvbbPWkvGcZRpJ6ZSBe29EqV77U0XHbQ3w8bmEW1G8MrCpZkcKCj3+/ba+2sI+oRb0f6zZDKZKH/yyjKZjOPNGyzZPHv7dexyU2/qvH09P4tSKhwn6huOHx83nC+Y36whWJMZL608qI/mTFun1ybsH99Dcj+xVxl/rVYOGesTNjevOtyzp8+/IEf7wcOvVpAAAAAASUVORK5CYII="/>
// </defs>
// </svg>

                ) : (
                  <img src={whitecrisscross} alt="criss-cross" className="absolute " />
//                   <svg width="1025" height="764" viewBox="0 0 1025 764" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
// <rect width="1025" height="764" rx="382" fill="url(#pattern0_1_222)" fill-opacity="0.2"/>
// <rect width="1025" height="764" rx="382" fill="url(#paint0_linear_1_222)"/>
// <defs>
// <pattern id="pattern0_1_222" patternContentUnits="objectBoundingBox" width="0.0653659" height="0.0811518">
// <use xlink:href="#image0_1_222" transform="scale(0.000487805 0.00065445)"/>
// </pattern>
// <linearGradient id="paint0_linear_1_222" x1="512.5" y1="-7.9967e-07" x2="522.5" y2="652.5" gradientUnits="userSpaceOnUse">
// <stop stop-color="#E0E8F6" stop-opacity="0"/>
// <stop offset="1" stop-color="#E0E8F6"/>
// </linearGradient>
// <image id="image0_1_222" width="134" height="124" preserveAspectRatio="none" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIYAAAB8CAYAAACscMjuAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAPISURBVHgB7d1bstsgDIBhyfvfW/vYFbSdvnQHVi0BPiApK+j/zbQncQzGiQcD5qK///w1UbWHPP9UJF7rs00kNvk2fxm+3s8Nz25236b+9gnkQeZ+oiJvoLl1xRN7v3Ht8b1/TGZ64iNdge6IeIS1LayutOn2mY1UzWRp/LfefCUvPvcwHu8IsKId6YvjSXx+xDXOWPYwciZpJdzevfa44ktSncc54ppf1zzm/A7PJM+EzPNd8a7P3oTsafgK++67x3ik95dfGMDm24+fdgmQeI7jFwY5Boprv88Dy0V2gcwLuhc3EhTPPYTCJxrKrQSVFzqv2agDHK7bbmolOIzCJ5BF4ZMbCQpv+VTKGMgsaiWUMVBcdpNh4LQeogHFpZQx0KAdA61LaPlEZfTHQOH9QSl8osWFgYI+n2hZtHwaLZ+ouJWgxa0EhXfeehq4qK6ioLqKltFRBwUNXPiI4QMoovBpxqWBinElKPzB6lVnVsF/T+mPgYb36rto+ERmd9xKgNOTY8RINMoYyLy6KsCBlk98RAMXWuQYKKJJPGYeBk5Kn090mDIaVdRKKHwiYxoEtGJciQCZ0YMLjfl0leoqTqOjDtVVZMqgZrSMhWzQo1aCItoxaN9CRjsGWvPpKkUMFHoJ9xJk6n0+BTjF8AFaMZApDVz4hPVKUHhOwRBFtFiWAkU8dudZCTKzW33iFAEymsTRoDMwGrG2u1ErQRLVVcoYyJSRaPhAuZWgGC2fXBcovAcXRQwk0eeTmYHRofCJll8Y3ExwoJc4WnNcCUUMnCLHUIYPIGFGHfRUmB8DFQvZoLUauATIeIiGFjkGCm/CIMdAEUMUyTFQRHWV1QeQWaw+QHUVFf0xUKynq+QYKJhRB8WYnI2yJxKW10TP6POJxpqDCzissasUMpBQXcUHNImjGHNw3TSJI/FnJQIkDB9Aay5LQRkDp+glLqyiiEyFIYroUcZAsYYokmXgNJfwBg523/T5RDWGD7AsBZJo4GJQM7IxqFnp9okklte0mxwDh2j5ZIgiOr6EN7cSnLwzsNdZBdj5s5LnZkKOgQOrKOIjmsRRUCtBS+dDNMoYOD1XhH7/8cvGPFwj73jn5LLxMGW9Vxmvo6V0lUvmprFdV+D3M8+SYkCTjuzJr8T1d/Yc82Orjp1HsHXMcfx10arMtHl8qxk/UrylYZ1D7Gs2wutX58UZXtZx5Qgh7/YtfdtXNc/zPP6+/d1vvZC5/3kO70Aem2mKk1CdSRYp6ZH5y7y/wXYO+XzWAfaBZHsc63eVLUOY8Rzx/QPNsOw3xm0t4QAAAABJRU5ErkJggg=="/>
// </defs>
// </svg>

                )} */}
      {dark ? (
        <>
          {/* Desktop dark mode */}
          <img
            src={blackcrisscross}
            alt="criss-cross"
            className="absolute sm:block hidden w-256 h-190"
          />
          {/* Mobile dark mode */}
          <img
            src={crisscrossinverted}
            alt="criss-cross-inverted"
            className="absolute sm:hidden w-84 h-140"
          />
        </>
      ) : (
        <>
          {/* Desktop light mode */}
          <img
            src={whitecrisscross}
            alt="criss-cross"
            className="absolute sm:block hidden w-256 h-190"
          />
          {/* Mobile light mode — make inverted white */}
          {/* <img
      src={crisscrossinverted}
      alt="criss-cross-inverted"
      className="absolute sm:hidden w-84 h-140 brightness-0 invert"
    /> */}
          <svg
            width="339"
            height="564"
            viewBox="0 0 339 564"
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            className="absolute sm:hidden w-84 h-140 text-slate-200"
          >
            <defs>
              <pattern
                id="pattern0_1_442"
                patternContentUnits="objectBoundingBox"
                width="0.19764"
                height="0.109929"
              >
                <use
                  xlink:href="#image0_1_442"
                  transform="scale(0.00147493 0.000886525)"
                />
              </pattern>
              <linearGradient
                id="paint0_linear_1_442"
                x1="195.628"
                y1="710.906"
                x2="-93.9725"
                y2="-32.5261"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.218511" stop-color="#1A1A1A" />
                <stop
                  offset="0.922752"
                  stop-color="#1A1A1A"
                  stop-opacity="0.65"
                />
              </linearGradient>
              <image
                id="image0_1_442"
                width="134"
                height="124"
                preserveAspectRatio="none"
                xlink:href="data:image/png;base64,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"
              />
            </defs>
          </svg>
        </>
      )}

      {/* <div className="] bg-gradient-to-l from-zinc-900 to-zinc-900/60 rounded-[500px]" /> */}
      <img
        src={realProfilePic}
        alt="nothing"
        className="absolute w-52 h-48 rounded-full sm:mt-35 sm:ml-102 mt-16 ml-16"
      />
      <div className="absolute sm:mt-90 sm:ml-70 mt-74 ml-8 text-neutral-600 sm:text-6xl text-4xl font-bold font-['Poppins'] dark:text-white">
        Abhinav Gupta
      </div>
      <div className="absolute sm:mt-109 sm:ml-96 mt-86 ml-18 text-sky-400 sm:text-2xl text-lg font-semibold font-['Poppins']  ">
        <span className="bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text text-transparent ">
          Full Stack Developer
        </span>
        <span>🧙‍♂️</span>
      </div>
      <div className="absolute sm:w-210  sm:h-24 w-80 h-40 sm:mt-120 sm:ml-25 mt-100 ml-2 tracking-wider text-center text-neutral-600 sm:text-lg text-sm font-medium font-['Poppins'] leading-loose dark:text-gray-300">
        As a passionate full stack developer, I love crafting seamless digital
        experiences — from intuitive, pixel-perfect frontends to robust scalable
        backends — turning ideas into impactful, user-friendly solutions.
      </div>
      <button
        onClick={() => handleScroll("#Contact")}
        data-property-1="Default"
        className="relative sm:w-48 sm:h-14 w-40 h-10 sm:mt-158 mt-150 sm:ml-106 ml-22 rounded-[75px] outline-1 outline-offset-[-1px] outline-neutral-600 dark:outline-sky-400 dark:hover:bg-sky-500 "
      >
        <label className="justify-start text-neutral-600 dark:text-white text-base font-medium font-['Montserrat']">
          Contact Me
        </label>
      </button>
    </section>
  );
}

export default Hero;
