import React from 'react';

const ClinicConsultation = () => {
  const specialities = [
    { name: "Dentist", description: "Teething troubles? Schedule a dental checkup", image: "https://www.practostatic.com/consumer-home/desktop/images/1558283618/sp-dentist@2x.jpg" },
    { name: "Gynecologist/Obstetrician", description: "Explore for women's health, pregnancy and infertility treatments", image: "https://www.practostatic.com/consumer-home/desktop/images/1558283618/sp-gynecologist@2x.jpg" },
    { name: "Dietitian/Nutrition", description: "Get guidance on eating right, weight management and sports nutrition", image: "https://www.practostatic.com/consumer-home/desktop/images/1558283618/sp-dietitian@2x.jpg" },
    { name: "Physiotherapist", description: "Pulled a muscle? Get it treated by a trained physiotherapist", image: "https://www.practostatic.com/consumer-home/desktop/images/1558283618/sp-physiotherapist@2x.jpg" },
    { name: "General surgeon", description: "Need to get operated? Find the right surgeon", image: "https://www.practostatic.com/consumer-home/desktop/images/1558283618/sp-general-surgeon@2x.jpg" },
    { name: "Orthopedist", description: "For Bone and Joints issues, spinal injuries and more", image: "https://www.practostatic.com/consumer-home/desktop/images/1558283618/sp-orthopedist@2x.jpg" }
  ];

  return (
    <section id="doctors" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Book an appointment for an in-clinic consultation
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Find experienced doctors across all specialties
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialities.map((speciality, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <img src={speciality.image} alt={speciality.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{speciality.name}</h4>
                <p className="text-sm text-gray-600">{speciality.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClinicConsultation;