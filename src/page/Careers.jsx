import React from "react";
import { Button, Input, Select } from "antd";

const { Option } = Select;

function App() {
  return (
    <div className="bg-[#030303] text-white min-h-screen">
      <div className="max-w-[1400px] m-auto px-4">
        <div className="bg-[#0a0a0a] rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10 mt-6">
          <div>
            <h2 className="text-4xl font-bold mb-4">Careers</h2>
            <p className="text-gray-400 max-w-[520px] mb-6 text-[14px]">
              Join our team of innovators and help shape the future of
              technology. We’re always looking for passionate individuals to
              grow with us.
            </p>
            <Button className="!bg-blue-600 !border-none h-[40px] text-[14px]">
              View Open Roles
            </Button>
          </div>

          <img
            src="https://via.placeholder.com/300"
            alt="careers"
            className="w-[300px] rounded-xl"
          />
        </div>

        <div className="flex flex-wrap gap-4 mt-10">
          <Select defaultValue="Department" className="w-[200px]" size="large">
            <Option value="1">Design</Option>
          </Select>

          <Select defaultValue="Experience" className="w-[200px]" size="large">
            <Option value="1">1+ year</Option>
          </Select>

          <Select defaultValue="Job Type" className="w-[200px]" size="large">
            <Option value="1">Full Time</Option>
          </Select>

          <Select defaultValue="Workplace" className="w-[200px]" size="large">
            <Option value="1">Remote</Option>
          </Select>

          <Input
            placeholder="Search jobs..."
            className="w-[250px] h-[40px] text-[14px]"
          />
        </div>

        <h2 className="text-center text-2xl mt-14 mb-8 font-semibold">
          Open Positions
        </h2>

        <div className="grid md:grid-cols-2 gap-6 pb-10">
          <div className="bg-[#0a0a0a] p-6 rounded-xl">
            <h3 className="text-[16px] font-semibold mb-2">Web Designer</h3>
            <p className="text-gray-400 mb-1 text-[14px]">
              Salary: $45,000 - $60,000
            </p>
            <p className="text-gray-400 mb-4 text-[14px]">
              Experience: 1+ year
            </p>
            <Button
              className="!bg-blue-600 !border-none h-[40px] text-[14px]"
              block
            >
              Apply Now
            </Button>
          </div>

          <div className="bg-[#0a0a0a] p-6 rounded-xl">
            <h3 className="text-[16px] font-semibold mb-2">
              Mobile App Developer
            </h3>
            <p className="text-gray-400 mb-1 text-[14px]">
              Salary: $55,000 - $75,000
            </p>
            <p className="text-gray-400 mb-4 text-[14px]">
              Experience: 2+ years
            </p>
            <Button
              className="!bg-blue-600 !border-none h-[40px] text-[14px]"
              block
            >
              Apply Now
            </Button>
          </div>

          <div className="bg-[#0a0a0a] p-6 rounded-xl">
            <h3 className="text-[16px] font-semibold mb-2">
              Digital Marketing Specialist
            </h3>
            <p className="text-gray-400 mb-1 text-[14px]">
              Salary: $50,000 - $65,000
            </p>
            <p className="text-gray-400 mb-4 text-[14px]">
              Experience: 3+ years
            </p>
            <Button
              className="!bg-blue-600 !border-none h-[40px] text-[14px]"
              block
            >
              Apply Now
            </Button>
          </div>

          <div className="bg-[#0a0a0a] p-6 rounded-xl">
            <h3 className="text-[16px] font-semibold mb-2">Project Manager</h3>
            <p className="text-gray-400 mb-1 text-[14px]">
              Salary: $60,000 - $80,000
            </p>
            <p className="text-gray-400 mb-4 text-[14px]">
              Experience: 5+ years
            </p>
            <Button
              className="!bg-blue-600 !border-none h-[40px] text-[14px]"
              block
            >
              Apply Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
