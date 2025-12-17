import React from 'react'
import "aos/dist/aos.css";
import { GiShakingHands } from "react-icons/gi";
import { PiUsersThreeBold } from "react-icons/pi";
import { GiStarsStack } from "react-icons/gi";

const Emergency = () => {

  const features = [
    {
      icon: <GiShakingHands className="text-4xl text-blue-900" />,
      title: "Reliable Solutions",
      desc: "We ensure dependable & professional support."
    },
    {
      icon: <PiUsersThreeBold className="text-4xl text-blue-900" />,
      title: "Fast Response",
      desc: "Quick action from trained experts."
    },
    {
      icon: <GiStarsStack className="text-4xl text-blue-900" />,
      title: "Trusted & Reliable",
      desc: "Top-rated service with proven results."
    }
  ];

  return (
    <div className="mt-10 pt-10 px-6 sm:px-10 md:px-16 lg:px-24 bg-blue-100" data-aos="fade-up">

      {/* Heading Section */}
      <section data-aos="fade-up">
        <h2 className="text-center text-xl md:text-3xl font-extrabold mb-2 text-red-800">
          Emergency Response
        </h2>

        <p className="text-center text-gray-900 text-base md:text-lg tracking-wide drop-shadow-sm">
          24/7 Support for Critical Situations
        </p>

        <p className="text-center text-base md:text-lg leading-relaxed 
                      max-w-3xl mx-auto px-3 mt-4 text-gray-800">
          Our emergency response team is available around the clock to handle urgent
          issues—whether it’s an electrical fault, AC failure, or sudden water leak—
          ensuring quick action and uninterrupted safety.
        </p>
      </section>

      {/* Feature Cards */}
      <section className="py-12" data-aos="fade-up">
        <div className="max-w-6xl mx-auto 
                        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100
                        hover:shadow-2xl hover:-translate-y-1 transition-all duration-300
                        flex flex-col items-center text-center"
            >

              {/* Icon Circle */}
              <div data-aos="fade-up" className="w-20 h-20 rounded-full bg-blue-100 
                              flex items-center justify-center shadow-inner mb-5">
                {item.icon}
              </div>

              <h2 className="text-xl font-bold text-blue-900 mb-2">{item.title}</h2>

              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
};

export default Emergency;
