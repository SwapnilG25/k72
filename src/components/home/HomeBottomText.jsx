import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-5 ">
      <p className='absolute lg:w-[20vw] w-66 lg:right-0 right-0 bottom-27  lg:bottom-20 font-[font1] lg:text-[1vw] text-xs lg:leading-relaxed leading-tight'>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
      <div className='lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-20 flex items-center px-2 lg:pt-1 lg:px-6 border-white rounded-full uppercase'>
        <Link className='text-[6vw] lg:mt-3' to='/projects'>Projets</Link>
      </div>
      <div className='lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50]  lg:h-20 flex items-center px-2 lg:pt-1 lg:px-6 border-white rounded-full uppercase'>
        <Link className='text-[6vw] lg:mt-3' to='/agence'>agence</Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
