import React from 'react';

const About = () => {
  return (
    <div className="px-6 py-12">

      {/* 🚀 Hero Section with Two Columns */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-semibold text-navy-900 mb-4">Welcome to Think Academies</h1>
          <p className="text-lg text-gray-700">We help businesses grow through powerful and smart digital marketing strategies.</p>
        </div>
        <div className="flex-1">
          <img
            src="About.png"
            alt="ThinkAcademies"
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* 🌟 Mid Hero Section with Scrolling Text */}
      <div className="mt-12 py-8 bg-blue-100">
        <div className="text-center text-xl font-semibold text-blue-700">
          Boost Your Brand with Us — We design strategies that convert, engage, and inspire. Let's take your business to the next level.
        </div>
      </div>

      {/* 📦 Horizontal Info Boxes */}
<div className="flex flex-col md:flex-row gap-6 mt-12 justify-center items-stretch">
  <div className="info-box text-center p-6 bg-blue-900 shadow-lg rounded-lg text-white w-full md:w-1/3">
    <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
    <p>Deliver top-notch digital marketing services that help businesses thrive online.</p>
  </div>

  <div className="info-box text-center p-6 bg-blue-900 shadow-lg rounded-lg text-white w-full md:w-1/3">
    <h2 className="text-2xl font-semibold mb-4">Our Services</h2>
    <p>SEO, PPC, Social Media, Content Marketing, Branding, and more.</p>
  </div>

  <div className="info-box text-center p-6 bg-blue-900 shadow-lg rounded-lg text-white w-full md:w-1/3">
    <h2 className="text-2xl font-semibold mb-4">Why Us</h2>
    <p>We combine data-driven decisions with creative storytelling to generate results.</p>
  </div>
</div>

{/* 👥 Team Section */}
<div className="mt-16 text-center">
  <h2 className="text-3xl font-semibold text-navy-900 mb-8">Meet Our Team</h2>
  <div className="flex justify-center gap-40">

    {/* Shobhit Singh - IT Manager */}
    <div className="team-card relative bg-[url('shobit.jpg')] bg-cover bg-center w-64 h-64 shadow-lg rounded-lg text-white">
      <div className="absolute bottom-0 w-full bg-black/60 py-2 text-center">
        <h3 className="text-xl font-semibold">Shobhit Singh</h3>
        <p className="text-sm font-light">IT Manager</p>
      </div>
    </div>

    {/* Tanu Chaudhary - Growth Marketing Manager */}
    <div className="team-card relative bg-[url('tanu.jpg')] bg-cover bg-center w-64 h-64 shadow-lg rounded-lg text-white">
      <div className="absolute bottom-0 w-full bg-black/60 py-2 text-center">
        <h3 className="text-xl font-semibold">Tanu Chaudhary</h3>
        <p className="text-sm font-light">Growth Marketing Manager</p>
      </div>
    </div>

  </div>
</div>





      {/* 🏢 Gallery Section */}
      {/* 🏢 Gallery Section */}
<div className="mt-16 bg-navy-900 py-12">
  <h2 className="text-3xl font-semibold text-white text-center mb-8">Our Office Gallery</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-8">
    <img
      src="image1.png"
      alt="Office 1"
      className="w-full h-64 object-cover object-center rounded-lg shadow-md"
    />
    <img
      src="image2.png"
      alt="Office 2"
      className="w-full h-64 object-cover object-center rounded-lg shadow-md"
    />
    <img
      src="image3.png"
      alt="Office 3"
      className="w-full h-64 object-cover object-center rounded-lg shadow-md"
    />
    <img
      src="image4.png"
      alt="Office 4"
      className="w-full h-64 object-cover object-center rounded-lg shadow-md"
    />
  </div>
</div>


    </div>
  );
};

export default About;
