import React from "react";
import Header from "./Header";
import TechicalCofounder from "./TechnicalCofounder";

function FirstPage() {
  return (
    <>
      <section
        className="bg-no-repeat h-[90vh]"
        style={{
          backgroundImage:
            "url('/images/Mask_group(1).png'), url('/images/Mask_group(2).png')",
          backgroundPosition: "right top, left 100%",
          backgroundSize: "70% auto, 12% auto",
        }}
      >
        <Header />
        <TechicalCofounder />
      </section>
    </>
  );
}

export default FirstPage;
