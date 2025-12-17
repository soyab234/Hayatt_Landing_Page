import React from 'react'
import "aos/dist/aos.css";

const About = () => {
  return (
    <div className="" data-aos="fade-up">

      {/* ABOUT SECTION */}
      <div id="About" className="px-6 md:px-20 lg:px-40 flex flex-col lg:flex-row items-center gap-10 mt-10"  data-aos="fade-up">

        {/* LEFT CONTENT */}
        <div className="flex flex-col w-full lg:w-1/2"  data-aos="fade-up">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About Us
          </h1>
          <p className="text-gray-700 leading-relaxed"  data-aos="fade-up">
            We are a trusted facility services company committed to delivering reliable, high-quality maintenance solutions 
            for residential, commercial, and industrial properties. With a strong focus on professionalism, safety, and 
            customer satisfaction, we offer a wide range of services including HVAC, electrical, plumbing, cleaning, and 
            renovation support. Our experienced team works with precision and dedication to ensure smooth operations, quick 
            response times, and long-lasting results.
          </p>
        </div>

        {/* IMAGE */}
        <div className="w-full lg:w-1/2" data-aos="fade-up">
          <img
            className="rounded-3xl shadow-md w-full object-cover"
            src="https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-1-1-54.webp"
            alt="About Us"
          />
        </div>

      </div>

      {/* IMPACT SECTION */}
      <section className="bg-white py-16 mt-10"  data-aos="fade-up">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800 mb-12">
            Our Reach & Impact
          </h2>

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10" data-aos="fade-up">

            <div className="flex flex-col items-center"  data-aos="fade-up">
              <h3 className="text-5xl font-bold text-blue-600">
                4,000<span className="text-blue-600">+</span>
              </h3>
              <p className="text-gray-700 mt-2 text-lg">Satisfied Customers</p>
            </div>

            <div className="flex flex-col items-center"  data-aos="fade-up">
              <h3 className="text-5xl font-bold text-blue-600">
                3,000<span className="text-blue-600">+</span>
              </h3>
              <p className="text-gray-700 mt-2 text-lg">Properties Under Maintenance</p>
            </div>

            <div className="flex flex-col items-center" data-aos="fade-up">
              <h3 className="text-5xl font-bold text-blue-600">
                300<span className="text-blue-600">+</span>
              </h3>
              <p className="text-gray-700 mt-2 text-lg">Skilled Staff</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}

export default About
