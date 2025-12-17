import React from "react";
import "aos/dist/aos.css";

const Service = () => {
  return (
    <div  data-aos="fade-up" id="Services" className="bg-blue-100">

      {/* Heading */}
      <div data-aos="fade-up" className="flex justify-center px-4 md:px-0">
        <h1 className="text-3xl md:text-4xl font-bold mt-10 text-center">
          Our Core Services
        </h1>
      </div>

      {/* Services Section */}
      <section data-aos="fade-up" className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">

          {/* Scroll on mobile - grid on md+ */}
          <div data-aos="fade-up" className="overflow-x-auto md:overflow-visible scroll-smooth -mx-4 px-4 md:px-0 md:mx-0 ">

            <div className="flex md:grid md:grid-cols-4 gap-8 w-max md:w-auto">

              {/* Card 1 */}
              <article data-aos="fade-up" className="w-[240px] md:w-[290px] p-6 bg-white shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-semibold mb-3 text-center" data-aos="fade-up" >
                  HVAC Maintenance
                </h3>
                <div className="h-40 md:h-48 overflow-hidden rounded-xl">
                  <img
                    data-aos="fade-up" 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    src="https://hayattgroup.ae/wp-content/uploads/2025/11/hayatt-service-2.webp"
                    alt="HVAC Maintenance"
                  />
                </div>
                <p className="text-gray-600 mt-3" data-aos="fade-up" >
                  Reliable heating, ventilation, and AC solutions ensuring comfort and efficiency.
                </p>
              </article>

              {/* Card 2 */}
              <article data-aos="fade-up" className="w-[240px] md:w-[290px] p-6 bg-white shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-semibold mb-3 text-center" data-aos="fade-up" >
                  Electrical Services
                </h3>
                <div className="h-40 md:h-48 overflow-hidden rounded-xl">
                  <img
                    data-aos="fade-up" 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    src="https://hayattgroup.ae/wp-content/uploads/2025/11/Electrical.jpg"
                    alt="Electrical Services"
                  />
                </div>
                <p className="text-gray-600 mt-3" data-aos="fade-up" >
                  Complete electrical inspection, repair, and installation for safe operations.
                </p>
              </article>

              {/* Card 3 */}
              <article data-aos="fade-up" className="w-[240px] md:w-[290px] p-6 bg-white shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-semibold mb-3 text-center" data-aos="fade-up" >
                  Plumbing Solutions
                </h3>
                <div className="h-40 md:h-48 overflow-hidden rounded-xl">
                  <img
                    data-aos="fade-up" 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    src="https://hayattgroup.ae/wp-content/uploads/2025/11/Plumbing.jpg"
                    alt="Plumbing Solutions"
                  />
                </div>
                <p className="text-gray-600 mt-3" data-aos="fade-up" >
                  End-to-end plumbing services including leak repair, drainage, and upgrades.
                </p>
              </article>

              {/* Card 4 */}
              <article data-aos="fade-up" className="w-[240px] md:w-[290px] p-6 bg-white shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-semibold mb-3 text-center" data-aos="fade-up" >
                  Annual Maintenance Contract (AMC)
                </h3>
                <div className="h-40 md:h-48 overflow-hidden rounded-xl">
                  <img
                    data-aos="fade-up" 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    src="https://hayattgroup.ae/wp-content/uploads/2025/11/AMC-building.webp"
                    alt="AMC Services"
                  />
                </div>
                <p className="text-gray-600 mt-3" data-aos="fade-up"  >
                  Professional cleaning services to maintain hygiene and a spotless environment.
                </p>
              </article>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Service;
