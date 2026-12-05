import React, { useState } from 'react';
import { Form, Button, Row, Col, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { saveShippingAddress } from '../../redux/slices/cartSlice';
import CheckoutSteps from '../common/CheckoutSteps';

const ShippingAddressScreen = () => {
  const { shippingAddress, cartItems } = useSelector((state) => state.cart);
  const [form, setForm] = useState({
    address: shippingAddress.address || '',
    city: shippingAddress.city || '',
    postalCode: shippingAddress.postalCode || '',
    country: shippingAddress.country || '',
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress(form));
    navigate(cartItems.length > 0 ? '/placeorder' : '/dashboard');
  };

  return (
    <>
      <CheckoutSteps current={2} />
      <Row className="justify-content-center">
        <Col xs={12} md={7} lg={6}>
          <Card className="p-4 shadow-sm border-0">
            <h1 className="h3 mb-3">Shipping address</h1>
            <Form onSubmit={submitHandler}>
              {[
                ['address', 'Street address'],
                ['city', 'City'],
                ['postalCode', 'Postal code'],
                ['country', 'Country'],
              ].map(([name, label]) => (
                <Form.Group key={name} controlId={name} className="mb-3">
                  <Form.Label>{label}</Form.Label>
                  <Form.Control name={name} value={form[name]} onChange={onChange} required />
                </Form.Group>
              ))}
              <Button type="submit" className="w-100">
                {cartItems.length > 0 ? 'Continue' : 'Save address'}
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default ShippingAddressScreen;
