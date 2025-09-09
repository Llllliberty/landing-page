import React from "react";

function FullstackConsulting() {
  return (
    <div
      className="flex max-w-5xl mb-20 px-8 py-2 bg-cover bg-no-repeat justify-between items-center"
      style={{
        backgroundImage: "url('./images/Rectangle_346568744.png')",
        backgroundSize: "auto 100%",
      }}
    >
      <div className="grid gap-3">
        <h3
          className="text-small_title font-bold bg-cover bg-no-repeat"
          style={{
            backgroundImage: "url('./images/Rectangle_346568748.png')",
            backgroundSize: "auto 15px",
            backgroundPosition: "left 85%",
          }}
        >
          Full-stack Consulting
        </h3>
        <h5 className="text-paragraph w-4/5">
          Expert guidance on architecture, tech stack, and bestpractices for
          building robust and scalable applications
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
        src="./images/image_12974.png"
        alt="Full-stack Consulting"
        className="self-center w-64 h-64"
      ></img>
    </div>
  );
}

export default FullstackConsulting;
