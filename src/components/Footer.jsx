import React from "react";
 import "aos/dist/aos.css";

const Footer = () => {
     const linkSections = [
        {
            title: "Quick Links",
            links: ["Home", "Best Sellers", "Offers & Deals", "Contact Us", "FAQs"]
        },
        {
            title: "Need Help?",
            links: ["Delivery Information", "Return & Refund Policy", "Payment Methods", "Track your Order", "Contact Us"]
        },
        {
            title: "Follow Us",
            links: [ "Twitter", "Facebook", "YouTube"]
        }
    ];
  return (
    <>
       <div className="px-6 md:px-16 lg:px-24 xl:px-32 bg-blue-100 text-semibold" data-aos="fade-up">
            <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-900">
                <div>
                    <img className="w-34 md:w-32" src="https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-1-1-2.webp" alt="logo" />
                    <p className="max-w-[410px] mt-6">Hayatt Group offers trusted facility management services with a dedicated team committed to delivering timely maintenance, enhanced safety, and exceptional service quality.</p>
                </div>
                <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5">
                    {linkSections.map((section, index) => (
                        <div key={index}>
                            <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">{section.title}</h3>
                            <ul className="text-sm space-y-1">
                                {section.links.map((link, i) => (
                                    <li key={i}>
                                        <a href="#" className="hover:underline transition">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
            <p className="py-4 text-center text-sm md:text-base text-gray-500/80">
                Copyright 2025 © <a href="https://hayattgroup.ae/">Hayatt Group</a> All Right Reserved.
            </p>
        </div>
    </>
  );
};

export default Footer;

