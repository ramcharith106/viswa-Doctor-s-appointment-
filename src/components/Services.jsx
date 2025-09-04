import React from 'react';

const Services = () => {
  const services = [
    {
      title: "Instant Video Consultation",
      description: "Connect within 60 secs",
      image: "https://www.practostatic.com/consumer-home/desktop/images/1597423628/dweb_instant_video_consulation.png"
    },
    {
      title: "Find Doctors Near You",
      description: "Confirmed appointments",
      image: "https://www.practostatic.com/consumer-home/desktop/images/1597423628/dweb_find_doctors.png"
    },
    {
      title: "Surgeries",
      description: "Safe and trusted surgery centers",
      image: "https://www.practostatic.com/consumer-home/desktop/images/1597423628/dweb_surgeries.png"
    }
  ];

  return (
    <section id="services" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <img src={service.image} alt={service.title} className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;