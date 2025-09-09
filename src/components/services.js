import React from "react";
import FullstackConsulting from "./FullstackConsulting";
import TechnologyAcceleration from "./TechnologyAcceleration";
import ProductIncubation from "./ProductIncubation";
import DedicatedDevelopment from "./DedicatedDevelopment";

function Services() {
  return (
    <div
      className="bg-background justify-center border-box justify-items-center py-3 bg-no-repeat"
      style={{
        backgroundImage:
          "url('/images/Mask_group@2x(4).png'), url('/images/Mask_group@2x(6).png'), url('/images/Mask_group@2x(7).png')",
        backgroundPosition: "right top, right 85%, left 55%",
        backgroundSize: "28% auto, 12% auto, 15% auto",
      }}
    >
      <div className="max-w-5xl mb-20 pt-10">
        <div
          className="flex bg-no-repeat mb-1"
          style={{
            backgroundImage: "url('/images/Ellipse_6204.png')",
            backgroundPosition: "left 48%",
            backgroundSize: "4%",
          }}
        >
          <h3 className="pl-5 pt-5 text-logo font-bold">Services</h3>
        </div>
        <div className="pt-5 mt-10 max-w-5xl mb-11">
          <h1 className="text-title font-bold">
            Building with Precision,Delivering with lmpact.
          </h1>
          <h3 className="text-paragraph mb-5 mt-5">
            We provide end-to-end solutions to bring your digital ideas to life.
          </h3>
          <button className="flex items-center mt-10 space-x-3 bg-button py-2.5 px-4 rounded-full hover:bg-button_hover max-w-50 max-h-14">
            <h5 className="text-button text-white">Connect with our experts</h5>
          </button>
        </div>
      </div>
      <section>
        <FullstackConsulting />
        <ProductIncubation />
        <TechnologyAcceleration />
        <DedicatedDevelopment />
      </section>
    </div>
  );
}

export default Services;
