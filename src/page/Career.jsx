import React from "react";
import { Button, Input } from "antd";
import bg from "../assets/image copy.png";
function App() {
  return (
    <div className="bg-black text-white">
      <div className="max-w-[1400px] m-auto px-4">
        <div className="relative h-[300px] rounded-xl overflow-hidden mt-6">
          <img
            src={bg}
            alt="hero"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold">WEB DESIGNER</h1>
            <Button className="!bg-blue-600 !border-none mt-4 px-10 h-[40px]">
              Apply Now
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-[#0a0a0a] p-6 rounded-xl">
              <h2 className="font-semibold mb-4">ABOUT THIS POSITION</h2>
              <p className="text-gray-400 text-sm mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry...
              </p>
              <p className="text-gray-400 text-sm">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry...
              </p>
            </div>

            <div className="bg-[#0a0a0a] p-6 rounded-xl">
              <h2 className="font-semibold mb-4">RESPONSIBILITIES</h2>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>• Lorem Ipsum is simply dummy text</li>
                <li>• Lorem Ipsum is simply dummy text</li>
                <li>• Lorem Ipsum is simply dummy text</li>
                <li>• Lorem Ipsum is simply dummy text</li>
              </ul>
            </div>

            <div className="bg-[#0a0a0a] p-6 rounded-xl">
              <h2 className="font-semibold mb-4">REQUIREMENTS</h2>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>• Lorem Ipsum is simply dummy text</li>
                <li>• Lorem Ipsum is simply dummy text</li>
                <li>• Lorem Ipsum is simply dummy text</li>
              </ul>
            </div>

            <div className="bg-[#0a0a0a] p-6 rounded-xl">
              <h2 className="font-semibold mb-4">BENEFITS</h2>
              <p className="text-gray-400 text-sm">
                Lorem Ipsum is simply dummy text of the printing industry...
              </p>
            </div>

            <div className="bg-[#0a0a0a] p-6 rounded-xl">
              <h2 className="mb-4">Apply Now</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <Input placeholder="First Name*" className="h-[40px]" />
                <Input placeholder="Last Name*" className="h-[40px]" />
              </div>

              <Input placeholder="Email*" className="h-[40px] mt-4" />
              <Input
                placeholder="Headline(Optional)"
                className="h-[40px] mt-4"
              />
              <Input placeholder="Phone Number" className="h-[40px] mt-4" />

              <textarea
                placeholder="Application Submission"
                className="w-full mt-4 h-[100px] bg-transparent border border-gray-700 rounded-md p-2 text-sm"
              />

              <div className="border border-dashed border-gray-600 mt-4 p-6 text-center text-gray-400 text-sm">
                Drag & Drop File Here or Browse File
              </div>

              <Button block className="!bg-blue-600 !border-none mt-4 h-[40px]">
                Submit Application
              </Button>
            </div>
          </div>

          <div className="bg-[#0a0a0a] p-6 rounded-xl h-fit">
            <h2 className="mb-4">WEB DESIGNER</h2>

            <p className="text-gray-400 text-sm mb-2">
              Salary: $45,000 - $60,000 per year
            </p>
            <p className="text-gray-400 text-sm mb-2">Experience: 1+ year</p>
            <p className="text-gray-400 text-sm mb-4">Deadline: 30/09/2025</p>

            <h3 className="mb-2">SKILLS</h3>
            <p className="text-gray-400 text-sm mb-4">
              Proficiency in Adobe Creative Suite, UI/UX design principles...
            </p>

            <Button block className="!bg-blue-600 !border-none h-[40px]">
              Apply Now
            </Button>
          </div>
        </div>

        <h2 className="mt-14 mb-6 text-xl">Similar Positions</h2>

        <div className="grid md:grid-cols-2 gap-6 pb-10">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-[#0a0a0a] p-6 rounded-xl">
              <h3 className="mb-2 font-semibold">WEB DESIGNER</h3>
              <p className="text-gray-400 text-sm mb-2">
                Salary: $45,000 - $60,000
              </p>
              <p className="text-gray-400 text-sm mb-4">Experience: 1+ year</p>
              <Button block className="!bg-blue-600 !border-none h-[40px]">
                Apply Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
