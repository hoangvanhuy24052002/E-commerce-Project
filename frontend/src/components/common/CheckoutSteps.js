import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const steps = [
  { label: 'Sign In', to: '/login' },
  { label: 'Shipping', to: '/shipping' },
  { label: 'Place Order', to: '/placeorder' },
];

// current = how many steps are reachable (1–3)
const CheckoutSteps = ({ current }) => (
  <Nav className="justify-content-center mb-4">
    {steps.map((step, i) => (
      <Nav.Item key={step.label}>
        {i < current ? (
          <Nav.Link as={Link} to={step.to} className={i === current - 1 ? 'fw-bold' : ''}>
            {i + 1}. {step.label}
          </Nav.Link>
        ) : (
          <Nav.Link disabled>
            {i + 1}. {step.label}
          </Nav.Link>
        )}
      </Nav.Item>
    ))}
  </Nav>
);

export default CheckoutSteps;
