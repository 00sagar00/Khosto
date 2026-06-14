import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-60 text-sm">
        <div>
          <img src={assets.LOGO} className="mb-5 w-32" alt="Logo" />
          <p className="w-full md:w-2/3 text-gray-600">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Aspernatur, voluptate quo doloribus animi officia quasi corrupti
            laborum facilis corporis iusto at magnam id. Tempore accusamus
            consectetur vitae voluptatem sunt! Odio?
          </p>
        </div>

        <div className="mt-9">
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="mt-9">
          <p className="text-xl font-medium mb-5">Get In Touch</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>9849445490 </li>
            <li>koiralasagar495@gmail.com</li>
          </ul>
        </div>
      </div>

      <div>
        <hr />
        <p className="py-5 text-sm text-center ">
          Copyright 2026@ khosto.com - All Rights Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
