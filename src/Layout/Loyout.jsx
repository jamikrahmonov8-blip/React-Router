import React from "react";
import Home from "../page/Home";
import { Outlet, Link } from "react-router";
import { Button } from "antd";
import logo from "../assets/logo.png";
import Footer from "../components/Footer";
function Loyout() {
  return (
    <div className="m-[0px] p-[0px] bg-[#030303]">
      <div className="flex gap-[20px] text-[white] items-center justify-between max-w-[1400px] m-auto">
        <img src={logo} alt="Logo" width={148} />
        <div className="flex gap-[30px]">
          <Link to={"/"}>Home</Link>
          <Link to={"/about"}>Services</Link>
          <Link to={"/careers"}>Careers</Link>
          <Link to={"/career"}>Career Details</Link>
          <Link to={"/contact"}>Contact</Link>
        </div>
        <div>
          <Button variant="solid" color="blue">
            Contact Us
          </Button>
        </div>
      </div>
      <div>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default Loyout;
