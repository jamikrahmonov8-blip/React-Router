import React from "react";
import { Button } from "antd";

function About() {
  return (
    <div className="bg-black text-white">
      <div className="max-w-[1400px] m-auto px-4">
        <div className="bg-[#0a0a0a] mt-6 rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <h1 className="text-3xl font-semibold mb-4">
              Our Comprehensive{" "}
              <span className="text-blue-500">Digital Solutions</span>
            </h1>

            <p className="text-gray-400 text-[14px] max-w-[550px]">
              At Catalyst Analytics, we offer a comprehensive suite of digital
              solutions designed to propel your business to new heights in the
              digital realm. With a team of skilled professionals, cutting-edge
              technologies, and a passion for innovation, we are committed to
              delivering exceptional results for every project we undertake.
            </p>
          </div>

          <img
            src="https://via.placeholder.com/350"
            alt="gear"
            className="w-[300px]"
          />
        </div>

        <div className="text-center mt-16">
          <h2 className="text-2xl font-semibold">Our Services</h2>
          <p className="text-gray-500 text-sm mt-2">
            Comprehensive AI, blockchain, and analytics solutions powered by
            deep expertise in machine learning and data engineering
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12 pb-16">
          {[
            {
              title: "Machine Learning Solutions",
              desc: "Custom ML models designed and optimized for your specific business challenges.",
              list: ["Deep learning", "Computer vision", "Model optimization"],
            },
            {
              title: "Blockchain Development",
              desc: "End-to-end blockchain solutions from smart contract development.",
              list: ["Smart contracts", "DeFi", "Token implementation"],
            },
            {
              title: "Algorithmic Trading",
              desc: "Advanced trading algorithms leveraging ML for market analysis.",
              list: ["Trading strategies", "Market analysis", "Performance"],
            },
            {
              title: "Data Engineering",
              desc: "Build robust data infrastructure that scales with your business.",
              list: ["Data pipelines", "Big data", "ETL workflows"],
            },
            {
              title: "Predictive Analytics",
              desc: "Transform your data into actionable insights.",
              list: ["Time series", "BI", "Visualization"],
            },
            {
              title: "MLOps & Infrastructure",
              desc: "Enterprise-grade infrastructure for deploying ML models.",
              list: ["CI/CD", "Monitoring", "Scaling"],
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#0a0a0a] rounded-2xl p-8 border border-transparent hover:border-blue-500 transition"
            >
              <img
                src="https://via.placeholder.com/120"
                alt="icon"
                className="mb-6"
              />

              <h3 className="text-lg font-semibold mb-3">{item.title}</h3>

              <p className="text-gray-400 text-sm mb-4">{item.desc}</p>

              <ul className="text-gray-400 text-sm space-y-1 mb-6">
                {item.list.map((el, idx) => (
                  <li key={idx}>• {el}</li>
                ))}
              </ul>

              <Button className="!bg-transparent !text-white !border-gray-600 flex items-center gap-2 h-[36px] px-4">
                → Book a Call
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
