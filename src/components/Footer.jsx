import React from "react";
import { Button } from "antd";
import {
  FacebookOutlined,
  TwitterOutlined,
  LinkedinOutlined,
} from "@ant-design/icons";

function Footer() {
  return (
    <footer className="bg-[#030303] text-white px-6 py-10 mt-10">
      <div className="max-w-[1400px] mx-auto">

        <div className="flex flex-col md:flex-row justify-between gap-10">

          <div>
            <h1 className="text-xl font-bold mb-3">Catalyst Analytics</h1>
            <p className="text-gray-400 text-sm">
              contact@catalystanalytics.io
            </p>
            <p className="text-gray-400 text-sm mt-2">
              +1 (469) 712-4672
            </p>
            <p className="text-gray-400 text-sm mt-2">
              5511 Parkcrest Dr, Austin, TX
            </p>
          </div>

          <div className="flex gap-10">
            <ul className="space-y-2 text-gray-300 flex gap-[30px]">
              <li>Home</li>
              <li>Services</li>
              <li>Portfolio</li>
              <li>About Us</li>
              <li>Careers</li>
            </ul>
          </div>

          <div className="flex flex-col items-start gap-4">
            <div className="flex gap-3 text-xl">
              <FacebookOutlined className="cursor-pointer hover:text-blue-500" />
              <TwitterOutlined className="cursor-pointer hover:text-blue-400" />
              <LinkedinOutlined className="cursor-pointer hover:text-blue-600" />
            </div>

            <Button type="primary" className="!bg-blue-600 !border-none">
              Contact Us
            </Button>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-5 flex flex-col md:flex-row justify-between text-gray-500 text-sm">
          <p>© 2025 Catalyst Analytics. All rights reserved.</p>
          <div className="flex gap-5 mt-3 md:mt-0">
            <span className="cursor-pointer hover:text-white">Privacy Policy</span>
            <span className="cursor-pointer hover:text-white">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;