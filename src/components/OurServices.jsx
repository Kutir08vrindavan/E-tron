import React from "react";

const services = [
  { name: "Acid Dilution Plant", description: "Handling acid safely and efficiently." },
  { name: "Electrolyte", description: "Electrolyte preparation and management." },
  { name: "Charging Tub", description: "Battery charging operations." },
  { name: "Global Optimization", description: "Optimize your global processes." },
  { name: "Repair", description: "Professional repair services." },
  { name: "Maintenance", description: "Routine maintenance for longevity." },
];

const OurServices = () => {
  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
