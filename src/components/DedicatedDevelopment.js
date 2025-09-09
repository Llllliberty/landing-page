import React from "react";

function DedicatedDevelopment() {
  return (
    <div
      className="flex max-w-5xl h-64 mb-20 pt-3 py-18 pb-5 px-8 bg-cover bg-no-repeat justify-between items-center"
      style={{
        backgroundImage: "url('./images/Rectangle_346568744(2).png')",
        backgroundSize: "auto 100%",
        backgroundPosition: "right",
      }}
    >
      <img
        src="./images/image_12977.png"
        alt="Full-stack Consulting"
        className="self-center ml-10"
        style={{ height: "120%" }}
      ></img>
      <div className="grid text-right gap-3">
        <h3
          className="text-small_title font-bold bg-cover bg-no-repeat"
          style={{
            backgroundImage: "url('./images/Rectangle_346568748.png')",
            backgroundSize: "auto 15px",
            backgroundPosition: "right 85%",
          }}
        >
          Dedicated Development
        </h3>
        <h5 className="text-paragraph w-4/5 ml-auto">
          From idea to MVP, we partner with you to build, launch,and grow your
          next big thing.
        </h5>
        <div className="flex gap-3 text-label ml-auto">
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
    </div>
  );
}

export default DedicatedDevelopment;
