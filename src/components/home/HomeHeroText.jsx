import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="pt-1 text-center mt-75 lg:mt-0" style={{ fontFamily: "font1" }}>
      <div className="lg:text-[9.5vw] text-[12vw] flex items-center justify-center uppercase lg:leading-[9vw] leading-[11vw]">
        L'étincelle
      </div>
      <div className="lg:text-[9.5vw] text-[12vw] flex items-center justify-center uppercase lg:leading-[9vw] leading-[11vw]">
        qui
        <div className="h-[7vw] w-[16vw] rounded-full -mt-3 overflow-hidden ">
          <Video />
        </div>
        génère
      </div>
      <div className="lg:text-[9.5vw] text-[12vw] flex items-center justify-center uppercase lg:leading-[9vw] leading-[11vw]">
        la créativité
      </div>
    </div>
  );
};

export default HomeHeroText;
