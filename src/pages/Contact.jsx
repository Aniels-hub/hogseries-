import React, { useState } from 'react';
import { Container, Row, Col, Button, Form, Card, Alert } from 'react-bootstrap';
import contactus from '../assets/Images/contactus.webp';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [showAlert, setShowAlert] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send the data to a server
    console.log('Form submitted:', formData);
    setShowAlert(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section position-relative">
        <img
          src={contactus}
          alt="Contact Us"
          className="w-100"
          style={{ height: "60vh", objectFit: "cover" }}
        />
        <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100 opacity-70" style={{background:'#333'}}></div>
        <div className="hero-content position-absolute top-50 start-50 translate-middle text-center text-light">
          <h1 className="display-4 fw-bold mb-3">Contact Us</h1>
          <p className="lead fs-4 mb-0">
            We'd love to hear from you. Get in touch with HOG Series Kitchen today!
          </p>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5 fw-bold">Get In Touch</h2>
          <Row className="g-4">
            <Col lg={4}>
              <Card className="h-100 border-0 shadow-sm text-center">
                <Card.Body className="p-4">
                  <i className="bi bi-geo-alt-fill text-primary fs-1 mb-3"></i>
                  <h5 className="card-title">Visit Us</h5>
                  <p className="card-text">
                    <strong>HOG Series Kitchen</strong><br />
                    123 Food Street<br />
                    Victoria Island, Lagos<br />
                    Nigeria
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4}>
              <Card className="h-100 border-0 shadow-sm text-center">
                <Card.Body className="p-4">
                  <i className="bi bi-telephone-fill text-success fs-1 mb-3"></i>
                  <h5 className="card-title">Call Us</h5>
                  <p className="card-text">
                    <strong>Phone:</strong> +234 801 234 5678<br />
                    <strong>WhatsApp:</strong> +234 901 234 5678<br />
                    <strong>Orders:</strong> +234 701 234 5678
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4}>
              <Card className="h-100 border-0 shadow-sm text-center">
                <Card.Body className="p-4">
                  <i className="bi bi-envelope-fill text-warning fs-1 mb-3"></i>
                  <h5 className="card-title">Email Us</h5>
                  <p className="card-text">
                    <strong>General:</strong> hello@hogkitchen.ng<br />
                    <strong>Orders:</strong> orders@hogkitchen.ng<br />
                    <strong>Partnerships:</strong> partners@hogkitchen.ng
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact Form and Map Section */}
      <section className="py-5">
        <Container>
          <Row className="g-5">
            <Col lg={6}>
              <h3 className="mb-4 fw-bold">Send Us a Message</h3>
              {showAlert && (
                <Alert variant="success" onClose={() => setShowAlert(false)} dismissible>
                  Thank you for your message! We'll get back to you soon.
                </Alert>
              )}
              <Form onSubmit={handleSubmit}>
                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group controlId="name">
                      <Form.Label>Full Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="email">
                      <Form.Label>Email Address *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group controlId="phone">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+234 XXX XXX XXXX"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="subject">
                      <Form.Label>Subject *</Form.Label>
                      <Form.Control
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="How can we help you?"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-4" controlId="message">
                  <Form.Label>Message *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    required
                  />
                </Form.Group>
                <Button variant="primary" size="lg" type="submit" className="px-5">
                  Send Message
                </Button>
              </Form>
            </Col>
            <Col lg={6}>
              <h3 className="mb-4 fw-bold">Find Us</h3>
              <div className="map-container mb-4">
                <div
                  className="bg-light d-flex align-items-center justify-content-center"
                  style={{ height: '300px', borderRadius: '8px' }}
                >
                  <div className="text-center">
                    <i className="bi bi-geo-alt-fill text-primary fs-1 mb-3"></i>
                    <p className="mb-0">Interactive Map</p>
                    <small className="text-muted">Map integration would go here</small>
                  </div>
                </div>
              </div>
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <h5 className="card-title mb-3">Business Hours</h5>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Monday - Friday</span>
                    <span>8:00 AM - 10:00 PM</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Saturday</span>
                    <span>9:00 AM - 11:00 PM</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Sunday</span>
                    <span>10:00 AM - 8:00 PM</span>
                  </div>
                  <hr />
                  <p className="mb-0 text-muted">
                    <small>Delivery available 24/7. Call ahead for large orders.</small>
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Social Media Section */}
      <section className="py-5  text-light" style={{background:'#e6b737ff'}}>
        <Container className="text-center">
          <h3 className="mb-4 fw-bold">Follow Us</h3>
          <p className="mb-4 fs-5">
            Stay connected and get the latest updates on our menu, specials, and events.
          </p>
          <div className="d-flex justify-content-center gap-4">
            <a href="#" className="text-light fs-2" aria-label="Facebook">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="#" className="text-light fs-2" aria-label="Instagram">
              <i className="bi bi-instagram"></i>
            </a>
            <a href="#" className="text-light fs-2" aria-label="Twitter">
              <i className="bi bi-twitter"></i>
            </a>
            <a href="#" className="text-light fs-2" aria-label="WhatsApp">
              <i className="bi bi-whatsapp"></i>
            </a>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-5 bg-light">
        <Container>
          <h3 className="text-center mb-5 fw-bold">Frequently Asked Questions</h3>
          <Row className="g-4">
            <Col md={6}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <h6 className="fw-bold text-primary mb-2">Do you offer delivery?</h6>
                  <p className="mb-0 text-muted">
                    Yes! We deliver within Lagos and surrounding areas. Delivery fees apply based on location.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <h6 className="fw-bold text-primary mb-2">Can I place advance orders?</h6>
                  <p className="mb-0 text-muted">
                    Absolutely! We recommend advance orders for parties and large groups. Call us at least 24 hours ahead.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <h6 className="fw-bold text-primary mb-2">Do you cater events?</h6>
                  <p className="mb-0 text-muted">
                    Yes, we provide catering services for weddings, corporate events, and private parties. Contact us for details.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <h6 className="fw-bold text-primary mb-2">Are you open on holidays?</h6>
                  <p className="mb-0 text-muted">
                    We're open on most holidays with modified hours. Check our social media or call ahead for holiday schedules.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Contact
