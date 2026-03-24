import { Button, Row, Col, Card, Collapse } from "antd";
import { PlusOutlined, CloseOutlined } from "@ant-design/icons";
import Header from "../components/Header";

const { Panel } = Collapse;

function Home() {
  return (
    <div>
      <Header />
      <div className="bg-[#030303] text-white py-10">
        <div className="max-w-[1400px] m-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between mb-20">
            <div className="max-w-[600px]">
              <h1 className="text-5xl font-semibold leading-tight mb-6">
                Transforming Data <br />
                into{" "}
                <span className="bg-blue-600 px-3 rounded-lg inline-block">
                  Decisions
                </span>
              </h1>

              <p className="text-gray-400 mb-6">
                Leverage the power of machine learning and AI to unlock insights
                and drive business growth.
              </p>

              <Button
                type="primary"
                size="large"
                className="bg-blue-600 border-none h-[48px] px-6 rounded-lg mb-6"
              >
                Book a Meeting
              </Button>

              <p className="text-gray-500 text-sm">
                👥 Over 100+ clients have worked with us
              </p>
            </div>

            <div className="mt-10 lg:mt-0">
              <div className="w-[320px] h-[320px] bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl flex items-center justify-center">
                *
              </div>
            </div>
          </div>

          <div className="border-y border-[#111] py-6 mb-20 flex flex-wrap items-center justify-between gap-6 text-gray-400">
            <span>zapier</span>
            <span>spotify</span>
            <span>zoom</span>
            <span>slack</span>
            <span>amazon</span>
            <span>adobe</span>
          </div>

          <div className="text-center mb-14">
            <h2 className="text-2xl font-medium">
              Our Ultimate Set of Services for Your <br />
              Ideas Implementation
            </h2>
          </div>

          <Row gutter={[24, 24]} className="mb-24">
            {[
              {
                title: "Predictive Analytics",
                desc: "Forecast trends and make data-driven decisions with our advanced ML models.",
              },
              {
                title: "AI Consulting",
                desc: "Expert guidance on implementing AI solutions for your business needs.",
              },
              {
                title: "Data Engineering",
                desc: "Build robust data pipelines and infrastructure for ML operations.",
              },
            ].map((item, i) => (
              <Col xs={24} md={12} lg={8} key={i}>
                <Card className="bg-[#0b0b0b] border border-[#111] rounded-2xl text-center p-6 h-full">
                  <div className="text-5xl mb-4">📊</div>
                  <h3 className="text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </Card>
              </Col>
            ))}
          </Row>

          <div className="text-center mb-10">
            <h2 className="text-2xl font-medium">Frequently Asked Questions</h2>
          </div>

          <div className="max-w-[900px] mx-auto">
            <Collapse
              accordion
              expandIconPosition="end"
              className="bg-transparent"
              expandIcon={({ isActive }) =>
                isActive ? (
                  <CloseOutlined className="text-blue-500" />
                ) : (
                  <PlusOutlined />
                )
              }
            >
              <Panel
                header={
                  <div className="flex items-center gap-4">
                    <span className="text-blue-500">01</span>
                    <span>What services does Catalyst Analytics provide?</span>
                  </div>
                }
                key="1"
                className="bg-[#0b0b0b] border border-[#111] rounded-xl mb-4"
              >
                <p className="text-gray-400">
                  Catalyst Analytics offers a range of services including
                  design, engineering, and project management. We specialize in
                  user experience design, web development, mobile app
                  development, custom software development, branding and
                  identity, and more.
                </p>
              </Panel>

              {[2, 3, 4, 5].map((num) => (
                <Panel
                  key={num}
                  header={
                    <div className="flex items-center gap-4">
                      <span className="text-gray-400">
                        {String(num).padStart(2, "0")}
                      </span>
                      <span>
                        Lorem Ipsum is simply dummy text of the printing
                      </span>
                    </div>
                  }
                  className="bg-[#0b0b0b] border border-[#111] rounded-xl mb-4"
                />
              ))}
            </Collapse>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
