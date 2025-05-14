import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [responseMsg, setResponseMsg] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setResponseMsg("✅ Message sent successfully!");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      className="bg-[url('contact.jpg')] bg-cover bg-center py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-sm p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center text-[#001f3d] mb-4">Contact Us</h2>
        <p className="text-center text-gray-600 mb-6">
          Feel free to reach out for any queries or support!
        </p>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="block text-lg font-medium text-gray-700">Name</label>
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-lg font-medium text-gray-700">Email</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-lg font-medium text-gray-700">Message</label>
            <textarea
              name="message"
              rows="5"
              placeholder="Type your message here..."
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-white text-blue-700 font-bold rounded-md border border-blue-700 hover:bg-blue-700 hover:text-white transition duration-300"
          >
            Send Message
          </button>

          {responseMsg && <p className="text-center text-green-600 mt-4">{responseMsg}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
