import React from 'react';

const Features = () => {
  return (
    <section className="features-section py-8 px-4 md:px-8 bg-gray-50">
      <div className="features-heading text-center mb-8">
        <h2 className="text-3xl font-bold text-[#001f3d] mb-2">Our Features</h2>
        <p className="text-gray-600 text-lg">Explore what makes our services stand out in the digital landscape.</p>
      </div>
      <div className="features-boxes grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[{
          title: "Google My Business (GMB)",
          img: "https://www.elearninfotech.com/img/skills/digitalmarketing/google-ads.webp",
          desc: "Enhance local visibility with optimized GMB listings."
        },
        {
          title: "SEO-Driven Strategy",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl0I0lp5K9oTkcQNRqvnye0rY_tybaByhuUaP_BNgSH569apwOlMcyjWWiIfeK6k60HK8&usqp=CAU",
          desc: "Boost your search rankings with effective SEO techniques."
        },
        {
          title: "Content Creation",
          img: "https://th.bing.com/th/id/OIP.CLBVr2MZCQHk1-Mb_rWIAQHaHa?pid=ImgDet&w=159&h=159&c=7",
          desc: "Drive engagement with high-quality, relevant content across platforms."
        },
        {
          title: "Advanced Analytics",
          img: "https://cdn-icons-png.flaticon.com/512/4202/4202840.png",
          desc: "Track, measure, and refine your digital campaigns with precision."
        },
        {
          title: "Social Media Marketing",
          img: "https://cdn-icons-png.flaticon.com/512/2965/2965567.png",
          desc: "Connect with your audience through curated social strategies."
        },
        {
          title: "Email Campaigns",
          img: "https://bowwe.com/upload/domain/37991/images/university/recruitment-specialist.webp?3820038",
          desc: "Send impactful emails that nurture leads and improve conversions."
        }].map((feature, i) => (
          <div className="features-box bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300" key={i}>
            <img 
              src={feature.img} 
              alt={feature.title} 
              className="feature-img w-full h-40 object-contain rounded-md mx-auto mb-4" 
            /> {/* Set the image to a smaller size with object-contain */}
            <h3 className="text-xl font-semibold text-[#001f3d]">{feature.title}</h3>
            <p className="text-gray-600 text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
