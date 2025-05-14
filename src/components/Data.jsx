import React, { useState } from 'react';

const EnrollPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic (e.g., sending data to backend)
    console.log(formData);
  };

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Side - Form */}
        <div className="md:w-1/2">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#001f3d] mb-6">
            Enroll for Data Science Course
          </h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-lg text-gray-700" htmlFor="name">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-lg text-gray-700" htmlFor="email">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-lg text-gray-700" htmlFor="phone">
                Phone Number
              </label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-lg text-gray-700" htmlFor="address">
                Address
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-[#001f3d] text-white px-6 py-3 rounded-md hover:bg-blue-800 transition duration-300"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Right Side - Payment Section */}
        <div className="md:w-1/2 mt-12 md:mt-0">
          <h2 className="text-3xl font-bold text-[#001f3d] mb-6">
            Choose Your Payment Method
          </h2>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <input type="radio" name="payment" id="upi" />
              <label htmlFor="upi" className="text-lg text-gray-700">UPI Payment</label>
            </div>
            <div className="flex items-center gap-4">
              <input type="radio" name="payment" id="cash" />
              <label htmlFor="cash" className="text-lg text-gray-700">Cash on Delivery</label>
            </div>
            <div className="flex items-center gap-4">
              <input type="radio" name="payment" id="card" />
              <label htmlFor="card" className="text-lg text-gray-700">Credit/Debit Card</label>
            </div>
            <div className="flex items-center gap-4">
              <input type="radio" name="payment" id="paypal" />
              <label htmlFor="paypal" className="text-lg text-gray-700">PayPal</label>
            </div>
            {/* Add more payment options as needed */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnrollPage;
