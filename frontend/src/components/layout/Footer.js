import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => (
  <footer className="bg-dark text-light py-3 mt-5">
    <Container className="text-center small">
      © {new Date().getFullYear()} ShopHub · Demo MERN store by Hoang Van Huy · Products from DummyJSON
    </Container>
  </footer>
);

export default Footer;
