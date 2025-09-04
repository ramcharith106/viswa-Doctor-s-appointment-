import React from 'react';

const OnlineConsultation = () => {
  const symptoms = [
    {
      title: "Period doubts or Pregnancy",
      image: "https://www.practostatic.com/consult/consult-home/symptoms_icon/irregular-painful+period.png"
    },
    {
      title: "Acne, pimple or skin issues",
      image: "https://www.practostatic.com/consult/consult-home/symptoms_icon/Acne.png"
    },
    {
      title: "Performance issues in bed",
      image: "https://www.practo.com/consult/static/images/top-speciality-sexology.svg"
    },
    {
      title: "Cold, cough or fever",
      image: "https://www.practostatic.com/consult/consult-home/symptoms_icon/coughing.png"
    },
    {
      title: "Child not feeling well",
      image: "https://www.practo.com/consult/static/images/top-speciality-pediatric.svg"
    },
    {
      title: "Depression or anxiety",
      image: "https://www.practostatic.com/acred/search-assets/2/12-mental-wellness.png"
    }
  ];

  return (
    <section id="consult" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Consult top doctors online for any health concern
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Private online consultations with verified doctors in all specialists
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {symptoms.map((symptom, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-sm text-center hover:shadow-md transition-shadow">
              <img src={symptom.image} alt={symptom.title} className="w-16 h-16 mx-auto mb-3" />
              <h4 className="text-sm font-medium text-gray-900 mb-2 leading-tight">{symptom.title}</h4>
              <button className="text-blue-600 text-sm font-semibold hover:underline">
                CONSULT NOW
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OnlineConsultation;