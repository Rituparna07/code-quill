import React, { useState } from 'react';
import '../styles/OurservicesPage.css';

const cardsData = [
  {
    title: 'HOME LOANS',
    description:
      'You generally take a home loan for either buying a house/flat or a plot of land for construction of a house, or renovation, extension and repairs to your existing house. Before you start the home loan process.',
    image: 'https://www.dhani-finance.com/images/loan_icon/mortgage.png',
  },
  {
    title: 'BUSINESS LOANS',
    description:
      'We understand that expanding and growing your business is the dream of every entrepreneur. At times, you may require an urgent flow of finance to fuel the growth of your enterprise. Our Business loans are designed just for that.',
    image: 'https://www.dhani-finance.com/images/loan_icon/pay.png',
  },
  {
    title: 'EDUCATION LOAN',
    description:
      'Education loan is the best way to pursue higher studies without getting your finances disturbed. Check all the details associated with education loan such as eligibility,documents required, application process.',
    image: 'https://www.dhani-finance.com/images/loan_icon/scholarship.png',
  },
  {
    title: 'CAR LOANS',
    description:
      'A car loan is pretty much what you think it is: It is a personal loan, the proceeds of which are used to purchase an automobile. ... In return, the borrower agrees to pay back the lender the amount of the loan plus .',
    image: 'https://www.dhani-finance.com/images/loan_icon/money.png',
  },
  {
    title: 'PERSONAL LOAN',
    description:
      'A personal loan is a type of unsecured loan and helps you meet your current financial needs. You dont usually need to pledge any security or collateral while availing a personal loan and your lender provides you .',
    image: 'https://www.dhani-finance.com/images/loan_icon/loan.png',
  },
  {
    title: 'AGRICULTURE LOAN',
    description:
      'An agriculture loan is an overdraft facility which could be used to meet the cost of farming, cultivation and working capital activities for agri-business and associated activities.This loan could also be used for.',
    image: 'https://www.dhani-finance.com/images/loan_icon/crops.png',
  },
];

const Ourservices = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleCard = (index) => {
    setActiveIndex(prevIndex => prevIndex === index ? null : index);
  };

  return (
    <div>
      <h1 className="heading">Our Services</h1>
      <div className="cards">
        {cardsData.map((card, index) => (
          <div className={`card ${activeIndex === index ? 'show' : ''}`} key={index}>
            <div className="card__image-holder">
              <img
                className="card__image"
                src={card.image}
                alt={card.title}
                onError={(e) => {
                  e.target.src =
                    'https://dummyimage.com/300x225/cccccc/000000&text=Image+Unavailable';
                }}
              />
            </div>
            <div className="card-title">
              <button
                type="button"
                className="toggle-info btn"
                onClick={() => toggleCard(index)}
              >
                <span className="left"></span>
                <span className="right"></span>
              </button>
              <h2>{card.title}</h2>
            </div>
            <div className={`card-flap-wrapper ${activeIndex === index ? 'open' : ''}`}>
              <div className="card-flap">
                <div className="card-description">
                  <p>{card.description}</p>
                </div>
                {/* Optional: Add Read More or CTA buttons here */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ourservices;
