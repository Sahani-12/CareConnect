import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="px-4 sm:px-10 lg:px-20">
      {/* Heading */}
      <div className="text-center text-3xl pt-12 text-gray-500">
        <p className="tracking-wide">
          ABOUT <span className="text-gray-800 font-semibold">US</span>
        </p>
      </div>

      {/* About section */}
      <div className="my-14 flex flex-col md:flex-row items-center gap-12">
        <img
          className="w-full md:max-w-[380px] rounded-xl shadow-md"
          src={assets.about_image}
          alt="About CareConnect"
        />

        <div className="flex flex-col justify-center gap-5 md:w-2/4 text-base leading-relaxed text-gray-600">
          <p>
            Welcome to <span className="font-medium text-gray-800">CareConnect</span>, your trusted
            partner in managing your healthcare needs conveniently and efficiently. We understand
            the challenges individuals face when it comes to scheduling doctor appointments and
            managing their health records.
          </p>

          <p>
            CareConnect is committed to excellence in healthcare technology. We continuously strive
            to enhance our platform by integrating the latest advancements to improve user
            experience and deliver superior service.
          </p>

          <div>
            <p className="text-lg font-semibold text-gray-800 mb-1">Our Vision</p>
            <p>
              To create a seamless healthcare experience for every user by bridging the gap between
              patients and healthcare providers, making quality care more accessible.
            </p>
          </div>
        </div>
      </div>

      {/* Why choose us */}
      <div className="text-center text-2xl my-8 text-gray-600">
        <p>
          WHY <span className="text-gray-800 font-semibold">CHOOSE US</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <div className="border rounded-xl px-10 py-10 flex flex-col gap-4 text-[15px] text-gray-600 hover:bg-primary hover:text-white transition duration-300 shadow-sm">
          <p className="text-lg font-semibold">Efficiency</p>
          <p>
            Streamlined appointment scheduling that fits perfectly into your busy lifestyle.
          </p>
        </div>

        <div className="border rounded-xl px-10 py-10 flex flex-col gap-4 text-[15px] text-gray-600 hover:bg-primary hover:text-white transition duration-300 shadow-sm">
          <p className="text-lg font-semibold">Convenience</p>
          <p>
            Easy access to a network of trusted healthcare professionals in your local area.
          </p>
        </div>

        <div className="border rounded-xl px-10 py-10 flex flex-col gap-4 text-[15px] text-gray-600 hover:bg-primary hover:text-white transition duration-300 shadow-sm">
          <p className="text-lg font-semibold">Personalization</p>
          <p>
            Tailored recommendations and reminders to help you stay on top of your health goals.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
