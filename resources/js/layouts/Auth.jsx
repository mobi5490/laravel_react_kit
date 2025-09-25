import React from "react";

// components

import Navbar from "../components/Navbars/AuthNavbar.jsx";
import FooterSmall from "../components/Footers/FooterSmall.jsx";


import bgImage from "../assets/img/register_bg_2.png";

export default function Auth({ children }) {
  return (
    <>
      <Navbar transparent />
      <main>
        <section className="relative w-full h-full py-40 min-h-screen">
          <div
            className="absolute top-0 w-full h-full bg-blueGray-800 bg-no-repeat bg-full"
            style={{
              backgroundImage: `url(${bgImage})`,
            }}
          ></div>
          {children}
          <FooterSmall absolute />
        </section>
      </main>
    </>
  );
}
