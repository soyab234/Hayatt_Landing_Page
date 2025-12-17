import React from "react";
  import AOS from "aos";
  import "aos/dist/aos.css";

const OtherService = () => {
    
  const services = [
    {
      title: "Swimming Pool Maintenance",
      img: "https://img500.exportersindia.com/product_images/bc-500/2022/2/4640451/swimming-pool-maintenance-services-1644991912-3193178.jpeg"
    },
    {
      title: "Carpentry Service",
      img: "https://www.jaipurhomeservice.com/upload/carpenter-online-services-in-jaipur.jpg"
    },
    {
      title: "Painting",
      img: "https://t4.ftcdn.net/jpg/01/01/68/85/240_F_101688527_0nbQXnoIejWz5H13Ey3sAzO2tQlwdgWT.jpg"
    }
  ];

  const services2 = [
    {
      title: "Handyman Services",
      img: "https://content.jdmagicbox.com/comp/def_content_category/handyman-services/80720d7787-handyman-services-3-608dm.jpg"
    },
    {
      title: "Dust Cleaning",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSTnElf9Hrj4yzvTIp_fhsAzZYszMfni3H0A&s"
    },
    {
      title: "Landspace Services",
      img: "https://www.shutterstock.com/image-photo/satellite-above-earth-topographic-surveys-260nw-2301100661.jpg"
    },
    {
      title: "Alluminium & glass works",
      img: "https://globalvrindia.com/assets/img/17344200402399259301a289aadbcf21d70af5ea525b4f32773eca4.doorsandwindows.jpg"
    }
  ];

 

  return (
    <div >
      {/* Heading */}
      <section data-aos="fade-up" className="flex justify-center items-center py-8">
        <h1 className="text-4xl font-bold text-center ">Other Services</h1>
      </section>

      {/* Services Grid */}
      <section data-aos="fade-up" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 md:px-20 lg:px-40">
        {services.map((service, index) => (
          <div
            key={index}
            className="rounded-xl relative overflow-hidden shadow-lg"
          >
            <img
              className="rounded-xl w-full h-[250px] object-cover"
              src={service.img}
              alt={service.title}
            />

            {/* Overlay */}
            <div data-aos="fade-up" className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-sm border border-white/30 shadow-lg text-white p-4 rounded-xl">
              <p className="text-lg font-semibold text-black">{service.title}</p>
              <button className="w-full mt-2 bg-blue-500 text-white font-semibold rounded-full px-4 py-2 
                shadow-md hover:bg-white hover:text-blue-600 hover:border hover:border-blue-600 
                transition duration-300">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Second Services Grid */}
      <section data-aos="fade-up" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-6 md:px-20 lg:px-40 mt-10">
        {services2.map((service2, index) => (
          <div
            key={index}
            className="rounded-xl relative overflow-hidden shadow-lg"
          >
            <img
              className="rounded-xl w-full h-[250px] object-cover"
              src={service2.img}
              alt={service2.title}
            />

            {/* Overlay */}
            <div data-aos="fade-up" className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-sm border border-white/30 shadow-lg text-white p-4 rounded-xl">
              <p className="text-lg font-semibold text-black">{service2.title}</p>
              <button className="w-full mt-2 bg-blue-500 text-white font-semibold rounded-full px-4 py-2 
                shadow-md hover:bg-white hover:text-blue-600 hover:border hover:border-blue-600 
                transition duration-300">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default OtherService;
