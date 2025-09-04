import React from 'react';

const Articles = () => {
  const articles = [
    {
      title: "12 Coronavirus Myths and Facts That You Should Be Aware Of",
      author: "Dr. Diana Borgio",
      category: "Coronavirus",
      image: "https://www.practostatic.com/fit/5fd27b74d9477cb633445cf3f105078bbc479910"
    },
    {
      title: "Eating Right to Build Immunity Against Cold and Viral Infections",
      author: "Dr. Diana Borgio",
      category: "Vitamins and Supplements",
      image: "https://www.practostatic.com/fit/bade52edc7fb158bf627216bf96c2b881a97f30c"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Read top articles from health experts
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Health articles that keep you informed about good health practices and achieve your goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <span className="text-sm text-blue-600 font-semibold">{article.category}</span>
                <h3 className="text-lg font-semibold text-gray-900 mt-2 mb-2">{article.title}</h3>
                <p className="text-sm text-gray-600">{article.author}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="text-blue-600 hover:underline font-semibold">
            See all articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default Articles;