import React from 'react'
import { Link } from 'react-router-dom'
import './Style.css'
import styles from './styles.module.css'
import Images from '../assets/Images/contactus.webp'
import story from '../assets/Images/story.avif'
import display from '../assets/Images/display.webp'
import chef2 from '../assets/Images/chef2.avif'

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero-section  text-light text-center py-5" style={{backgroundColor:'#333'}}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">About HOG Series Kitchen</h1>
          <p className="lead mb-4">Where Passion Meets Plate - Crafting Culinary Experiences Since 2020</p>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <p className="fs-5">
                Born from a love for bold flavors and warm hospitality, we bring you an unforgettable dining experience
                that celebrates the rich tapestry of African cuisine with a modern twist.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="mb-4 text-primary">Our Story</h2>
              <p className="mb-3">
                HOG Series Kitchen was founded with a simple yet powerful vision: to create a culinary haven where
                traditional African flavors meet contemporary presentation. Our journey began in 2020 when our founder,
                inspired by the vibrant street food culture of West Africa, decided to bring these authentic tastes
                to a modern dining audience.
              </p>
              <p className="mb-3">
                What started as a small family kitchen has grown into a beloved restaurant known for its commitment
                to quality, innovation, and community. We source the freshest ingredients and work with local farmers
                to ensure every dish tells a story of tradition and excellence.
              </p>
              <p>
                Today, HOG Series Kitchen stands as a testament to the power of culinary passion, bringing people
                together over plates of delicious, thoughtfully prepared food.
              </p>
            </div>
            <div className="col-lg-6">
              <img
                src={story}
                className="img-fluid rounded shadow"
                alt="Our Story" style={{ height: '400px', width:'450px', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 order-lg-2">
              <h2 className="mb-4 text-success">Our Mission</h2>
              <p className="mb-3">
                At HOG Series Kitchen, our mission is to preserve and celebrate the rich culinary heritage of Africa
                while making it accessible to food lovers everywhere. We believe that great food has the power to
                bring people together, create memories, and foster cultural understanding.
              </p>
              <p className="mb-3">
                We're committed to:
              </p>
              <ul className="list-unstyled">
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Using only the freshest, locally-sourced ingredients</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Supporting local farmers and sustainable practices</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Creating an inclusive dining experience for all</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Innovating traditional recipes with modern techniques</li>
              </ul>
            </div>
            <div className="col-lg-6 order-lg-1">
              <img
                src={display}
                className="img-fluid rounded shadow"
                alt="Our Mission"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 text-warning">Why Choose HOG Series Kitchen?</h2>
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <i className="bi bi-star-fill text-warning fs-1 mb-3"></i>
                  <h5 className="card-title">Authentic Flavors</h5>
                  <p className="card-text">
                    Experience the true taste of Africa with our carefully crafted recipes that honor traditional
                    cooking methods and ingredients.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <i className="bi bi-heart-fill text-danger fs-1 mb-3"></i>
                  <h5 className="card-title">Fresh Ingredients</h5>
                  <p className="card-text">
                    We partner with local farmers to ensure every ingredient is fresh, seasonal, and sustainably sourced.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <i className="bi bi-people-fill text-primary fs-1 mb-3"></i>
                  <h5 className="card-title">Community Focused</h5>
                  <p className="card-text">
                    We're more than a restaurant - we're a community hub where food brings people together.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 text-info">Meet Our Team</h2>
          <div className="row justify-content-center">
            <div className="col-md-4 text-center mb-4">
              <div className="card border-0 shadow">
                <img
                  src={chef2}
                  className="card-img-top"
                  alt="Chef"
                  style={{height: '250px', objectFit: 'cover'}}
                />
                <div className="card-body">
                  <h5 className="card-title">Chef Adebayo</h5>
                  <p className="card-text text-muted">Head Chef & Founder</p>
                  <p className="card-text">
                    With over 15 years of culinary experience, Chef Adebayo brings authentic African flavors
                    to every dish with passion and expertise.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 text-center mb-4">
              <div className="card border-0 shadow">
                <img
                  src={Images}
                  className="card-img-top"
                  alt="Manager"
                  style={{height: '250px', objectFit: 'cover'}}
                />
                <div className="card-body">
                  <h5 className="card-title">Sarah Johnson</h5>
                  <p className="card-text text-muted">Restaurant Manager</p>
                  <p className="card-text">
                    Sarah ensures every guest has an exceptional dining experience, combining hospitality
                    with our commitment to quality service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
