import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../Style/Services.css';

const Servicescard = ({ title, description, imageUrl, arrowUrl, slug }) => {
  const navigate = useNavigate();

  const handleSeeMore = () => {
    navigate(`/services/${slug}`); // Navigate with slug in URL
  };

  return (
    <div className="box-item">
      <div className="flip-box">
        {/* Front Side */}
        <div
          className="text-center flip-box-front"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="inner color-white">
            <h3 className="flip-box-header">{title}</h3>
            <p className=''>{description}</p>
            <img src={arrowUrl} alt="" className="flip-box-img transparent" />
          </div>
        </div>

        {/* Back Side */}
        <div
          className="text-center flip-box-back"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="inner color-white">
            <h3 className=".services-heading">{title}</h3>
            <p className='services-description'>{description}</p>
            <button className="flip-box-button" onClick={handleSeeMore}>
              See More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const arrowImg = 'https://s25.postimg.cc/65hsttv9b/cta-arrow.png';
   const items = [
    {
      title: 'Software Development',
      description:
        'We build scalable and high-performance software solutions tailored to your business needs.',
      imageUrl:
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
      slug: 'software-development',
    },
    {
      title: 'Website Development',
      description:
        'EquiConsulting offers custom development to boost growth and digital presence.',
      imageUrl:
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d',
      slug: 'website-development',
    },
    {
      title: 'UI/UX Design',
      description:
        'From wireframes to prototypes, we design with purpose for better usability.',
      imageUrl:
        'https://images.unsplash.com/photo-1605379399642-870262d3d051',
      slug: 'ui-ux-design',
    },
    {
      title: 'Academic Content Writing',
      description:
        'Customized academic writing solutions with originality and precision.',
      imageUrl:
        'https://images.unsplash.com/photo-1517842645767-c639042777db',
      slug: 'academic-content-writing',
    },
    {
      title: 'Digital Marketing',
      description:
        'SEO, social media & more – strategies that drive real results and ROI.',
      imageUrl:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
      slug: 'digital-marketing',
    },
    {
      title: 'Mobile App Development',
      description:
        'Full-cycle mobile app development for Android and iOS platforms.',
      imageUrl:
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
      slug: 'mobile-app-development',
    },
    {
      title: 'Web Content Writing',
      description:
        'Crafting compelling website content that engages visitors and drives conversions.',
      imageUrl:
        'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d',
      slug: 'web-content-writing',
    },
    {
      title: 'On Job Training',
      description:
        'The On-the-Job Training Program facilitates practical placement of trainees.',
      imageUrl:
        'https://images.unsplash.com/photo-1552664730-d307ca884978',
      slug: 'on-job-training',
    },
    {
      title: 'E-commerce Website Services',
      description:
        'We develop and enhance e-commerce websites to help businesses thrive in the digital marketplace.',
      imageUrl:
        'https://images.unsplash.com/photo-1521791136064-7986c2920216',
      slug: 'ecommerce-website-services',
    },
  ];


  return (
    <div className="services-section">
      <h2 className="services-heading">Our Services</h2>
      <p className="services-description">Turning possibilities into realities, one service at a time</p>
      <div className="box-container">
        {items.map((item, index) => (
          <Servicescard
            key={index}
            title={item.title}
            description={item.description}
            imageUrl={item.imageUrl}
            arrowUrl={arrowImg}
            slug={item.slug}
          />
        ))}
      </div>
    </div>
  );
};

export default Services;
