import React from "react";

function TechnologyAcceleration() {
  return (
    <div
      className="flex max-w-5xl h-64 mb-20 pt-5 px-8 bg-cover bg-no-repeat justify-between"
      style={{
        backgroundImage: "url('./images/Rectangle_346568744.png')",
        backgroundSize: "auto 100%",
      }}
    >
      <div className="grid">
        <h3
          className="text-small_title font-bold bg-cover bg-no-repeat"
          style={{
            backgroundImage: "url('./images/Rectangle_346568748.png')",
            backgroundSize: "auto 15px",
            backgroundPosition: "left 55%",
          }}
        >
          Technology Acceleration
        </h3>
        <h5 className="text-paragraph w-4/5">
          Accelerate your development cycles and enhance yourteam's capabilities
          with our hands-on expertise,
        </h5>
        <div className="flex gap-3 text-label">
          <p className=" bg-label bg-opacity-10 h-9 w-28 grid place-items-center">
            1099 taxes
          </p>
          <p className=" bg-label bg-opacity-10 h-9 w-28 grid place-items-center">
            Dependents
          </p>
          <p className=" bg-label bg-opacity-10 h-9 w-28 grid place-items-center">
            Trust Taxes
          </p>
        </div>
      </div>
      <img
        src="./images/image_12976.png"
        alt="Full-stack Consulting"
        className="self-center mr-20"
        style={{ height: "70%" }}
      ></img>
    </div>
  );
}

export default TechnologyAcceleration;
