import React from 'react';
import { FaEnvelope, FaPhoneAlt, FaDiscord } from 'react-icons/fa';

const SupportSection = () => {
  return (
    <section className="bg-base-200 py-16 px-4 md:px-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Need Support?</h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg md:text-xl">
          Have questions, suggestions, or need help with a game? Our support team is here to assist you. 
          Reach out through any of the channels below and we'll get back to you as soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Email Card */}
        <div className="card bg-primary text-primary-content shadow-xl hover:shadow-2xl transition duration-300">
          <div className="card-body text-center">
            <FaEnvelope className="mx-auto text-5xl mb-4" />
            <h3 className="card-title justify-center text-2xl mb-2">Email</h3>
            <p>support@gamify.com</p>
          </div>
        </div>

        {/* Phone Card */}
        <div className="card bg-secondary text-secondary-content shadow-xl hover:shadow-2xl transition duration-300">
          <div className="card-body text-center">
            <FaPhoneAlt className="mx-auto text-5xl mb-4" />
            <h3 className="card-title justify-center text-2xl mb-2">Phone</h3>
            <p>+1 (234) 567-8901</p>
          </div>
        </div>

        {/* Discord Card */}
        <div className="card bg-accent text-accent-content shadow-xl hover:shadow-2xl transition duration-300">
          <div className="card-body text-center">
            <FaDiscord className="mx-auto text-5xl mb-4" />
            <h3 className="card-title justify-center text-2xl mb-2">Discord</h3>
            <p>Join our community: discord.gg/gamify</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
