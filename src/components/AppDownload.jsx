import React from 'react';

const AppDownload = () => {
  return (
    <section id="download" className="py-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Download the Practo app</h2>
            <p className="text-gray-300 mb-6">
              Access video consultation with India's top doctors on the Practo app. Connect with doctors online, available 24/7, from the comfort of your home.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2">Get the link to download the app</label>
                <div className="flex">
                  <input
                    type="tel"
                    placeholder="+91"
                    className="flex-1 px-4 py-2 rounded-l-lg text-gray-900"
                    defaultValue="+91"
                  />
                  <button className="bg-blue-600 px-6 py-2 rounded-r-lg hover:bg-blue-700 transition-colors">
                    Send SMS
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <img
                src="https://www.practostatic.com/consumer-home/desktop/images/1597423628/google_play.png"
                alt="Google Play"
                className="h-10 cursor-pointer"
              />
              <img
                src="https://www.practostatic.com/consumer-home/desktop/images/1597423628/apple_store.png"
                alt="App Store"
                className="h-10 cursor-pointer"
              />
            </div>
          </div>

          <div className="text-center">
            <img
              src="https://www.practostatic.com/consumer-home/desktop/images/1597423628/footer-img.png"
              alt="Download Practo App"
              className="mx-auto max-w-full h-64"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;