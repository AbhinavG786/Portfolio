import React from "react";
import crisscross from "../../assets/crisscross.svg";
import profilePic from "../../assets/profilepic.svg";
 
function Hero(){
    return (
        // <div className="w-[1025px] h-[764px] bg-gradient-to-l from-zinc-900 to-zinc-900/60 rounded-[500px]" >
         <div className="w-[1025px] h-[764px] mt-[34px]">
        <img src={crisscross} alt="criss-cross" className="absolute ml-[125px]"/>
        {/* <div className="] bg-gradient-to-l from-zinc-900 to-zinc-900/60 rounded-[500px]" /> */}
        <img src={profilePic} alt="nothing" className="z-10 top-1/2 left-1/2 absolute w-52 h-48 mx-auto rounded-full border-4 border-white transform -translate-x-1/4 -translate-y-1/4" />
        </div>
    )
}

export default Hero