import React from "react";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import Newsletter from "../../utills/Newsletter";

const Contact = () => {
  return (
    <div className="bg-white font-sans overflow-hidden">
      {/* --- Top Banner --- */}
      <div className="w-full flex justify-center">
        <img
          className="w-full h-auto object-cover max-h-[350px]"
          src="/images/bannar.png"
          alt="Banner"
        />
      </div>

      {/* Contact Section*/}
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-[100px] py-[80px] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column*/}
          <div className="lg:col-span-4 flex flex-col gap-4 h-full">
            {/* Address Card */}
            <div className="border border-gray-100 rounded-lg p-5 text-center shadow-sm hover:border-green-600 transition-all bg-white flex-1 flex flex-col justify-center">
              <div className="w-10 h-10 mb-3 flex items-center justify-center bg-green-50 rounded-full mx-auto">
                <FiMapPin className="text-green-600 text-lg" />
              </div>
              <p className="text-xs text-gray-600">
                2715 Ash Dr. San Jose, South Dakota 83475
              </p>
            </div>

            {/* Email Card */}
            <div className="border border-gray-100 rounded-lg p-5 text-center shadow-sm hover:border-green-600 transition-all bg-white flex-1 flex flex-col justify-center">
              <div className="w-10 h-10 mb-3 flex items-center justify-center bg-green-50 rounded-full mx-auto">
                <FiMail className="text-green-600 text-lg" />
              </div>
              <p className="text-xs text-gray-600">Proxy@gmail.com</p>
              <p className="text-xs text-gray-600 leading-none mt-1">
                Help.proxy@gmail.com
              </p>
            </div>

            {/* Phone Card */}
            <div className="border border-gray-100 rounded-lg p-5 text-center shadow-sm hover:border-green-600 transition-all bg-white flex-1 flex flex-col justify-center">
              <div className="w-10 h-10 mb-3 flex items-center justify-center bg-green-50 rounded-full mx-auto">
                <FiPhone className="text-green-600 text-lg" />
              </div>
              <p className="text-xs text-gray-600">(219) 555-0114</p>
              <p className="text-xs text-gray-600 leading-none mt-1">
                (164) 333-0487
              </p>
            </div>
          </div>

          {/* Right Column*/}
          <div className="lg:col-span-8 border border-gray-100 rounded-lg p-8 shadow-sm bg-white flex flex-col">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Just Say Hello!
              </h2>
              <p className="text-gray-500 text-xs mb-6 max-w-lg">
                Do you fancy saying hi to me? Feel free to contact me.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full border border-gray-200 rounded-md py-2.5 px-4 text-sm focus:ring-1 focus:ring-green-500 outline-none"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full border border-gray-200 rounded-md py-2.5 px-4 text-sm focus:ring-1 focus:ring-green-500 outline-none"
                />
              </div>

              <input
                type="text"
                placeholder="Subjects"
                className="w-full border border-gray-200 rounded-md py-2.5 px-4 text-sm mb-4 focus:ring-1 focus:ring-green-500 outline-none"
              />

              <textarea
                rows="3"
                placeholder="Message"
                className="w-full border border-gray-200 rounded-md py-2.5 px-4 text-sm mb-4 focus:ring-1 focus:ring-green-500 outline-none resize-none"
              ></textarea>
            </div>

            <button className="bg-green-600 text-white px-6 w-[200px] py-4 rounded-full text-sm font-semibold hover:bg-green-700 transition-all">
              Send Message
            </button>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="w-full h-[300px] bg-gray-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648750455!2d-73.98784368459395!3d40.748817379328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
        ></iframe>
      </div>

      <Newsletter />

    </div>
  );
};

export default Contact;