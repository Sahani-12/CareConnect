import React from "react";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div className="px-4 sm:px-10 lg:px-20">
      {/* Heading */}
      <div className="text-center text-3xl pt-12 text-gray-500">
        <p>
          CONTACT <span className="text-gray-800 font-semibold">US</span>
        </p>
      </div>

      <div className="my-12 flex flex-col md:flex-row items-center justify-center gap-12 mb-28 text-sm">
        <img
          className="w-full md:max-w-[380px] rounded-xl shadow-md"
          src={assets.contact_image}
          alt="Contact CareConnect"
        />

        <div className="flex flex-col justify-center items-start gap-5 md:w-2/4 text-base leading-relaxed text-gray-600 px-4 sm:px-0">
          <p className="font-semibold text-lg text-gray-700">Our Office</p>
          <p className="text-gray-500">
            54709 Willms Station <br />
            Suite 350, Washington, USA
          </p>

          <p className="text-gray-500">
            Tel: (415) 555-0132 <br />
            Email: <span className="text-gray-600">ananddev@gmail.com</span>
          </p>

          <p className="font-semibold text-lg text-gray-700">
            Careers at CareConnect
          </p>
          <p className="text-gray-500">
            Learn more about our teams and current job openings.
          </p>

          <button className="border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500 mt-2">
            Explore Jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
