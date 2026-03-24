import React from "react";
import Dicor from "../assets/bgDicor.png";
import { Button } from "antd";
import bg from "../assets/Bg.png";
import peop from "../assets/peop.png";
function Header() {
  return (
    <div className="text-[white] h-[100vh] flex items-center max-w-[1400px] m-auto ">
      <img
        src={Dicor}
        className="absolute w-[939px] h-[732px] left-[-10px] z-10"
        alt=""
      />
      <div className="flex flex-col gap-[30px] items-start z-10">
        <h1 className="text-[72px] w-[712px] font-black">
          Transforming Data into{" "}
          <span className="p-[6px] bg-[#0A84FF] rounded-3xl">Decisions</span>
        </h1>
        <p className="text-[20px] w-[547px]">
          Leverage the power of machine learning and AI to unlock insights and
          drive business growth
        </p>
        <Button variant="solid" color="blue">
          Book a Meeting
        </Button>
        <div className="flex items-center ">
          <img src={peop} width={57} alt="" />
          <p>Over 100+ clients have worked with us</p>
        </div>
      </div>
      <div>
        <img src={bg} alt="" className="relative" />
      </div>
    </div>
  );
}

export default Header;
