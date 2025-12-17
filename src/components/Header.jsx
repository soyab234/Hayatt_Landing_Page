  import React, { useEffect, useState } from "react";
  import AOS from "aos";
  import "aos/dist/aos.css";

const Header = () => {
  useEffect(() => {
  AOS.init({ duration: 1000 });
}, []);
  const images = [
    "https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?cs=srgb&dl=pexels-pixabay-302769.jpg&fm=jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgvdeqJgdk8EymrEz7KLmx49TGzyYuyDs4-VKiio-oM_Rl4MII4cgceMO2OYmMgSPgfQ8&usqp=CAU",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      data-aos="fade-up"
      id="Home"
      className="relative px-6 md:px-10 lg:px-20 sm:mt-[25px] mt-20 overflow-hidden h-100vh w-full
"
    >
      {/* BACKGROUND IMAGES */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-all duration-1500 
            ${index === currentIndex ? "opacity-100 blur-sm" : "opacity-0 blur-sm"}
          `}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-0">
        
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center w-full lg:w-[55%] text-center lg:text-left items-center lg:items-start">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-snug text-white drop-shadow-lg">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Efficient
            </span>{" "}
            and professional facility care.
          </h1>

          <p className="mt-5 text-base md:text-lg lg:text-xl text-gray-200 max-w-xl leading-relaxed">
            Offering tailored AMC, HVAC, Electrical, Plumbing, and Renovation
            solutions for premium residential and commercial spaces across the UAE.
          </p>

          <button className="mt-8 bg-blue-600 text-white font-semibold rounded-full px-8 py-3 shadow-lg hover:bg-white hover:text-blue-600 hover:border hover:border-blue-600 transition-all duration-300">
            Join Our Annual Maintenance Program
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center w-full lg:w-[40%] lg:mt-45" >
          <img
            className="w-3/4 md:w-2/3 lg:w-full object-contain drop-shadow-2xl animate-fadeIn"
            src="https://hayattgroup.ae/wp-content/uploads/2025/11/hayatt-hearo.webp"
            alt="Hero"
          />
        </div>

      </div>
    </section>
  );
};

export default Header;

