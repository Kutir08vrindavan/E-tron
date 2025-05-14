import React, { useState } from "react";

const Service = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [successMessage, setSuccessMessage] = useState("");

  const handleOpenModal = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
    setSuccessMessage("");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPlan("");
    setFormData({ name: "", email: "", phone: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage("✅ Booking successful!");
    setFormData({ name: "", email: "", phone: "" });
    setTimeout(() => {
      setIsModalOpen(false);
    }, 2000);
  };

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-8">
        Our Digital Marketing Services
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {["Basic", "Standard", "Professional"].map((plan, idx) => {
          const prices = ["₹10999/month", "₹17,999/month", "₹27,999/month"];
          const descriptions = [
            "Perfect for Small Businesses & Startups",
            "For Growing Businesses Ready to Scale",
            "Advanced Features for Maximum Efficiency",
          ];

          return (
            <div
              key={plan}
              className="p-6 rounded-lg shadow-lg hover:shadow-xl transition-all bg-[#1d3c6b] text-white"
            >
              <h3 className="text-xl font-semibold mb-2">{plan} Plan</h3>
              <p className="font-medium mb-4">{descriptions[idx]}</p>
              <p className="text-2xl font-bold mb-4">{prices[idx]}</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>SEO (Search Engine Optimization)</li>
                <li>Social Media Optimization (SMO)</li>
                <li>Pay-Per-Click (PPC) Ads</li>
                <li>Content Marketing</li>
                <li>Website Optimization</li>
                <li>Google My Business (GMB)</li>
                <li>Reporting & Analytics</li>
                <li>Support</li>
              </ul>
              <button
                className="mt-4 py-2 px-4 bg-white text-[#1d3c6b] font-semibold rounded-lg hover:bg-gray-100 transition"
                onClick={() => handleOpenModal(`${plan} Plan - ${prices[idx]}`)}
              >
                Book Now
              </button>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
            <h2 className="text-2xl font-semibold mb-4">Get Started</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-lg font-medium text-gray-700">
                  Name:
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-lg font-medium text-gray-700">
                  Email:
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  required
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-lg font-medium text-gray-700">
                  Phone:
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  required
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-lg font-medium text-gray-700">
                  Selected Plan:
                </label>
                <input
                  type="text"
                  value={selectedPlan}
                  readOnly
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none bg-gray-100"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-500 text-white font-bold rounded-md hover:bg-blue-600 transition duration-300"
              >
                Submit
              </button>
              <button
                type="button"
                className="w-full py-3 mt-4 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition duration-300"
                onClick={handleCloseModal}
              >
                Cancel
              </button>

              {successMessage && (
                <p className="text-center text-green-500 mt-4">
                  {successMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Service;
