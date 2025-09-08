import React from "react";

function Header() {
  return (
    <header className="flex bg-transparent py-2 box-border">
      <div className="w-full justify-between flex py-2 px-8 items-center">
        <img
          src="/images/Group_2085677915.png"
          alt="Melfish logo"
          className="w-40 h-auto"
        ></img>
        <nav>
          <ul className="flex text-white space-x-6 items-center">
            <li className="group">
              <a
                className="relative px-4 py-3 block transition-colors duration-300 text-paragraph"
                href="#"
              >
                About Us
                <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-white rounded-full transition-all duration-400 ease-out group-hover:w-[50px] group-hover:left-1/2 group-hover:-translate-x-1/2"></div>
              </a>
            </li>
            <li className="group">
              <a
                className="relative px-4 py-3 block transition-colors duration-300 text-paragraph"
                href="#"
              >
                Products
                <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-white rounded-full transition-all duration-400 ease-out group-hover:w-[50px] group-hover:left-1/2 group-hover:-translate-x-1/2"></div>
              </a>
            </li>
            <li className="group">
              <a
                className="relative px-4 py-3 block transition-colors duration-300 text-paragraph"
                href="#"
              >
                Blog
                <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-white rounded-full transition-all duration-400 ease-out group-hover:w-[50px] group-hover:left-1/2 group-hover:-translate-x-1/2"></div>
              </a>
            </li>
            <li className="group">
              <a
                className="relative px-4 py-3 block transition-colors duration-300 text-paragraph"
                href="#"
              >
                See All Service
                <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-white rounded-full transition-all duration-400 ease-out group-hover:w-[50px] group-hover:left-1/2 group-hover:-translate-x-1/2"></div>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
