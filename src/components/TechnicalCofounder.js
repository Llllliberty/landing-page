import React from "react";

function TechicalCofounder() {
  return (
    <>
      <div className="h-[75vh] flex justify-center">
        <div className="flex w-full max-w-6xl ml-10 place-items-center">
          <div className="w-[58%] flex flex-col text-left">
            <h1 className="text-title font-bold">
              Your Technical Co-Founder in Melbourne
            </h1>
            <h3 className="text-paragraph max-w-lg mt-2">
              We build, accelerate, and scale exceptional digital products
              through expert consulting and hands-on incubation.
            </h3>
            <button className="flex items-center mt-8 space-x-3 bg-button text-white py-2 px-4 rounded-full hover:bg-button_hover max-w-48 max-h-14 text-button">
              <h5 className="text-base">See All Services</h5>
              <img
                src="images/Slice 4887.png"
                alt="See All Service"
                className="w-4 h-4 ml-2 border-2 border-dashed border-orange-300"
              />
            </button>
          </div>
          <div className="w-[52%]">
            <img
              src="images/image_12972.png"
              alt="Technical Co-founder"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default TechicalCofounder;
