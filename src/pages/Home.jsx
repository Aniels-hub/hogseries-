
import React from 'react';
import Images from '../assets/Images/cusine 1.avif';
import cusine2 from '../assets/Images/cusine 2.avif';
import cusine3 from '../assets/Images/cusine 3.avif';
import cusine4 from '../assets/Images/cusine 4.avif';
import meatpie from '../assets/Images/meatpie.jpg';
import jellofrice from '../assets/Images/jellofrice.jpg';
import peppersoup from '../assets/Images/peppersoup.jpg';
import story from '../assets/Images/story.avif';
import { Link } from 'react-router-dom';
import { Carousel } from 'react-bootstrap';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section position-relative">
        <Carousel>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src={Images}
              alt="Delicious Food 1"
              style={{ height: "90vh", objectFit: "cover" }}
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src={cusine2}
              alt="Delicious Food 2"
              style={{ height: "90vh", objectFit: "cover" }}
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src={cusine3}
              alt="Delicious Food 3"
              style={{ height: "90vh", objectFit: "cover" }}
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src={cusine4}
              alt="Jellof Rice"
              style={{ height: "90vh", objectFit: "cover" }}
            />
          </Carousel.Item>
        </Carousel>
        <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>
        <div className="hero-content position-absolute top-50 start-50 translate-middle text-center text-light">
          <h1 className="display-3 fw-bold mb-4">Welcome to HOG Series Kitchen</h1>
          <p className="lead fs-4 mb-4">
            Where passion meets plates. Experience authentic African cuisine with a modern twist.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="Menu">
              <button className="btn btn-warning btn-lg px-4 py-3 fw-bold">Order Now</button>
            </Link>
            <Link to="About">
              <button className="btn btn-outline-light btn-lg px-4 py-3 fw-bold">Learn More</button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Why Choose HOG Series Kitchen?</h2>
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <div className="feature-card p-4 h-100">
                <i className="bi bi-star-fill text-warning fs-1 mb-3"></i>
                <h4 className="mb-3">Authentic Flavors</h4>
                <p className="text-muted">
                  Experience the true taste of Africa with our traditional recipes passed down through generations.
                </p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="feature-card p-4 h-100">
                <i className="bi bi-clock-fill text-success fs-1 mb-3"></i>
                <h4 className="mb-3">Fresh & Fast</h4>
                <p className="text-muted">
                  Made with the freshest ingredients and prepared quickly to ensure you get hot, delicious food.
                </p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="feature-card p-4 h-100">
                <i className="bi bi-heart-fill text-danger fs-1 mb-3"></i>
                <h4 className="mb-3">Made with Love</h4>
                <p className="text-muted">
                  Every dish is prepared with care and passion, bringing the warmth of African hospitality to your table.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Dishes Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Our Popular Dishes</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <img
                  src={jellofrice}
                  className="card-img-top"
                  alt="Jellof Rice"
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title">Jellof Rice </h5>
                  <p className="card-text text-muted">Spicy Jellof rice with chicken or veggies</p>
                  <p className="fw-bold text-primary">₦1,500</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <img
                  src={meatpie}
                  className="card-img-top"
                  alt="Meat Pie"
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title">Meat Pie</h5>
                  <p className="card-text text-muted">Flaky pastry with savory meat filling</p>
                  <p className="fw-bold text-primary">₦1,000</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <img
                  src={peppersoup}
                  className="card-img-top"
                  alt="Pepper Soup"
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title">Pepper Soup</h5>
                  <p className="card-text text-muted">Hearty soup with meat and spices</p>
                  <p className="fw-bold text-primary">₦1,500</p>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <Link to="Menu">
              <button className="btn btn-warning btn-lg">View Full Menu</button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-5 text-light" style={{ backgroundColor:'#333' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="mb-4 fw-bold">Our Story</h2>
              <p className="mb-4 fs-5">
                Born from a love for bold flavors and warm hospitality, HOG Series Kitchen brings you
                an unforgettable dining experience that celebrates the rich tapestry of African cuisine.
              </p>
              <Link to="About">
                <button className="btn btn-warning btn-lg">Learn More About Us</button>
              </Link>
            </div>
            <div className="col-lg-6">
              <img
                src={story}
                alt="Our Kitchen"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-5 " style={{background:'#e7b837ff ', }}>
        <div className="container text-center">
          <h2 className="mb-4 fw-bold">Ready to Experience HOG Series Kitchen?</h2>
          <p className="lead mb-4">
            Order now and enjoy delicious, authentic African cuisine delivered fresh to your door.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="Menu">
              <button className="btn btn-dark btn-lg px-4">Order Online</button>
            </Link>
            <Link to="Contact">
              <button className="btn btn-outline-dark btn-lg px-4">Contact Us</button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
