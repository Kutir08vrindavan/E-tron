import React from 'react';

const Partner = () => {
  return (
    <section className="partner-section py-8 px-4 md:px-8 bg-[#1d3c6b] text-white">  {/* Set bg navy blue and text white */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Our Partners</h2>
        <p className="text-lg">We are proud to collaborate with these amazing companies.</p>
      </div>
      {/* Container for the horizontal boxes */}
      <div className="partner-boxes flex justify-around items-center space-x-8">
        {[{
          img: "OV.jpg",  // Replace with actual image links
          alt: "Partner 1",
        },
        {
          img: "chlothzy.png",  // Replace with actual image links
          alt: "Partner 2",
        },
        {
          img: "UK.jpg",  // Replace with actual image links
          alt: "Partner 3",
        },
        {
          img: "SK.jpg",  // Replace with actual image links
          alt: "Partner 4",
        }].map((partner, i) => (
          <div key={i} className="partner-box p-4 flex justify-center items-center">
            <img 
              src={partner.img} 
              alt={partner.alt} 
              className="w-40 h-90 object-contain rounded-lg shadow-lg"  // Adjust size as needed
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Partner;
