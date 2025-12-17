import React from "react";
 import "aos/dist/aos.css";

const OurPartners = () => {
  const logos = [
    "https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-42.webp",
    "https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-33.webp",
    "https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-34.webp",
    "https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-36.webp",
    "https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-37.webp",
    "https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-38.webp",
    "https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-39.webp",
    "https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-35.webp",
    "https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-40.webp",
    "https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-41.webp",
  ];

  return (
    <div  data-aos="fade-up" className="">
      <section className="w-full py-10 bg-blue-100 px-10 sm:px-10 md:px-24 lg:px-40 overflow-hidden">
        
        {/* Heading */}
        <h2 className="text-center text-xl md:text-2xl font-bold mb-2" data-aos="fade-up">
          Our Partners
        </h2>

        <p className="text-center text-xl md:text-4xl font-bold mb-8 
          bg-gradient-to-r from-blue-400 to-blue-700 bg-clip-text text-transparent
          drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]">
          Trusted by Leading Partners
        </p>

        {/* Infinite Scrolling Logos */}
        <div className="relative overflow-hidden" data-aos="fade-up">
          <div className="flex gap-10 animate-scroll whitespace-nowrap">
            {[...logos, ...logos, ...logos].map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt="partner"
                className="h-12 sm:h-16 md:h-20 lg:h-24 object-contain rounded-md"
              />
            ))}
          </div>
        </div>

      </section>
    </div>
  );
};

export default OurPartners;
