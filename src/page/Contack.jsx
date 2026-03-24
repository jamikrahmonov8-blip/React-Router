import { Button, Input, Row, Col, Card } from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";

const { TextArea } = Input;

export default function Contact() {
  return (
    <div className="bg-[#030303] text-white min-h-screen py-10">
      <div className="max-w-[1400px] m-auto px-4">
        <div className="bg-[#0b0b0b] rounded-3xl p-10 flex items-center justify-between mb-10 border border-[#111]">
          <div className="max-w-[500px]">
            <h1 className="text-4xl font-semibold mb-4">Contact Us</h1>
            <p className="text-gray-400 mb-6">
              Get in touch with our team to discuss how we can help transform
              your business. We’re here to help.
            </p>
            <Button
              type="primary"
              size="large"
              className="bg-blue-600 hover:bg-blue-500 border-none px-6 h-[48px] rounded-lg"
            >
              Get In Touch Now
            </Button>
          </div>

          <div className="hidden md:flex gap-4">
            <div className="w-[140px] h-[140px] bg-blue-500 rounded-full flex items-center justify-center text-4xl">
              💬
            </div>
            <div className="w-[100px] h-[100px] bg-white text-blue-500 rounded-full flex items-center justify-center text-2xl">
              💬
            </div>
          </div>
        </div>

        <Row gutter={[24, 24]}>
          <Col xs={24} lg={14}>
            <Card
              title={<span className="text-white">Send Us a Message</span>}
              className="bg-[#0b0b0b] border border-[#111] rounded-2xl"
              headStyle={{ borderBottom: "1px solid #111" }}
            >
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Input
                    placeholder="First Name"
                    className="bg-[#111] border-none text-white h-[45px]"
                  />
                  <Input
                    placeholder="Last Name"
                    className="bg-[#111] border-none text-white h-[45px]"
                  />
                </div>

                <Input
                  placeholder="Email"
                  className="bg-[#111] border-none text-white h-[45px]"
                />
                <Input
                  placeholder="Company"
                  className="bg-[#111] border-none text-white h-[45px]"
                />
                <Input
                  placeholder="Phone Number"
                  className="bg-[#111] border-none text-white h-[45px]"
                />

                <TextArea
                  placeholder="Message"
                  rows={4}
                  className="bg-[#111] border-none text-white"
                />

                <Button
                  type="primary"
                  block
                  size="large"
                  className="bg-blue-600 hover:bg-blue-500 border-none h-[48px] rounded-lg"
                >
                  Send ✈
                </Button>
              </div>
            </Card>
          </Col>

          <Col xs={24} lg={10} className="space-y-6">
            <Card
              title={<span className="text-white">Contact Information</span>}
              className="bg-[#0b0b0b] border border-[#111] rounded-2xl"
              headStyle={{ borderBottom: "1px solid #111" }}
            >
              <div className="space-y-5 text-gray-300">
                <div className="flex items-start gap-3">
                  <MailOutlined className="text-blue-500 text-lg mt-1" />
                  <div>
                    <p className="text-white">Email</p>
                    <p className="text-gray-400">
                      contact@catalystanalytics.io
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneOutlined className="text-blue-500 text-lg mt-1" />
                  <div>
                    <p className="text-white">Phone</p>
                    <p className="text-gray-400">(469) 712-4672</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <EnvironmentOutlined className="text-blue-500 text-lg mt-1" />
                  <div>
                    <p className="text-white">Office</p>
                    <p className="text-gray-400">
                      5511 Parkcrest Dr, Suite 103 <br />
                      Austin, TX 78731 <br />
                      United States
                    </p>
                  </div>
                </div>
              </div>
            </Card>
            <Card className="bg-[#0b0b0b] border border-[#111] rounded-2xl">
              <h3 className="text-white text-lg mb-2">Contact Information</h3>
              <p className="text-gray-400 mb-4">
                Want to discuss your project in detail? Schedule a free
                30-minute consultation with our team of experts. We’ll help you
                understand how our solutions can benefit your business.
              </p>

              <Button
                type="primary"
                block
                size="large"
                className="bg-blue-600 hover:bg-blue-500 border-none h-[48px] rounded-lg"
              >
                Book a Meeting
              </Button>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}
