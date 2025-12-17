import React, { useState, useEffect, useRef } from "react";
import { FaQuoteLeft } from "react-icons/fa";
 import "aos/dist/aos.css";

const Testimonial = () => {
  const testimonials = [
    {
      name: "John Mathew",
      role: "Building Manager",
      feedback:
        "Their facility management service has been exceptional. Quick response, professional team, and reliable preventive maintenance.",
    },
    {
      name: "Sarah Wilson",
      role: "Property Owner",
      feedback:
        "They transformed our property maintenance process with timely support and quality service. Highly recommended!",
    },
    {
      name: "Michael Adams",
      role: "Operations Head",
      feedback:
        "A perfect blend of technology and skilled staff. Our daily operations became smooth and efficient.",
    },
  ];

  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);
  const intervalRef = useRef(null);
  const [slideHeight, setSlideHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (containerRef.current) {
        setSlideHeight(containerRef.current.clientHeight);
      }
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      if (!isPaused) {
        setIndex((prev) => (prev + 1) % testimonials.length);
      }
    }, 3000);

    return () => clearInterval(intervalRef.current);
  }, [isPaused, testimonials.length]);

  const translateY = slideHeight ? -index * slideHeight : 0;

  return (
    <div className="flex flex-col lg:flex-row gap-8 px-6 sm:px-10 md:px-16 lg:px-24 py-16 bg-gray-50" data-aos="fade-up">
      
      {/* Testimonial Slider */}
      <section className="lg:w-1/2 w-full" data-aos="fade-up">
        <div className="max-w-4xl mx-auto text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-blue-600 text-center">
            What Our Clients Say
          </h2>

          <div
            ref={containerRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative overflow-hidden h-56"
          >
            <div
              className="transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateY(${translateY}px)`,
              }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  style={{ height: slideHeight || undefined }}
                  className="px-4 py-6 flex flex-col items-center justify-center"
                >
                  <FaQuoteLeft className="text-4xl text-blue-500 mb-4" />
                  <p className="text-gray-700 text-lg italic mb-4">
                    "{t.feedback}"
                  </p>
                  <h3 className="font-bold text-lg">{t.name}</h3>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full ${i === index ? "bg-blue-600" : "bg-gray-300"}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="lg:w-1/2 w-full flex justify-center items-center" data-aos="fade-up">
        <img
          className="rounded-2xl shadow-lg max-w-full h-auto"
          src="https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-1-1-51.webp"
          alt="Company Profile"
        />
      </section>
    </div>
  );
};

export default Testimonial;
