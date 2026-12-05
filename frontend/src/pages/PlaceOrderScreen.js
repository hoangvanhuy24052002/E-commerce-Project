import React, { useEffect } from 'react';
import { Row, Col, ListGroup, Card, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createOrder, resetOrder } from '../redux/slices/orderSlice';
import { clearCart, calcCartPrices } from '../redux/slices/cartSlice';
import CheckoutSteps from '../components/common/CheckoutSteps';
import Message from '../components/common/Message';

const PlaceOrderScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const { loading, error } = useSelector((state) => state.orders);
  const prices = calcCartPrices(cart.cartItems);

  useEffect(() => {
    dispatch(resetOrder());
    if (!cart.shippingAddress.address) navigate('/shipping');
    else if (cart.cartItems.length === 0) navigate('/cart');
  }, [dispatch, navigate, cart.shippingAddress.address, cart.cartItems.length]);

  const placeOrderHandler = async () => {
    const result = await dispatch(
      createOrder({
        orderItems: cart.cartItems.map(({ product, name, image, price, qty }) => ({ product, name, image, price, qty })),
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
      })
    );
    if (createOrder.fulfilled.match(result)) {
      // Navigate first so this page doesn't react to the now-empty cart
      navigate(`/order/${result.payload._id}`);
      dispatch(clearCart());
    }
  };

  const { address, city, postalCode, country } = cart.shippingAddress;

  return (
    <>
      <CheckoutSteps current={3} />
      <Row className="g-4">
        <Col md={8}>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <h2 className="h5">Shipping</h2>
              <p className="mb-0">
                {address}, {city} {postalCode}, {country} · <Link to="/shipping">Change</Link>
              </p>
            </ListGroup.Item>
            <ListGroup.Item>
              <h2 className="h5">Items</h2>
              <ListGroup variant="flush">
                {cart.cartItems.map((item) => (
                  <ListGroup.Item key={item.product}>
                    <Row className="align-items-center">
                      <Col xs={2}>
                        <img src={item.image} alt={item.name} className="cart-thumb" />
                      </Col>
                      <Col>
                        <Link to={`/product/${item.product}`}>{item.name}</Link>
                      </Col>
                      <Col xs="auto">
                        {item.qty} × ${item.price.toFixed(2)} = <strong>${(item.qty * item.price).toFixed(2)}</strong>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </ListGroup.Item>
          </ListGroup>
        </Col>
        <Col md={4}>
          <Card>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <h2 className="h5 mb-0">Order summary</h2>
              </ListGroup.Item>
              {[
                ['Items', prices.itemsPrice],
                ['Shipping', prices.shippingPrice],
                ['Tax (10%)', prices.taxPrice],
              ].map(([label, value]) => (
                <ListGroup.Item key={label} className="d-flex justify-content-between">
                  <span>{label}</span>
                  <span>${value.toFixed(2)}</span>
                </ListGroup.Item>
              ))}
              <ListGroup.Item className="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span>${prices.totalPrice.toFixed(2)}</span>
              </ListGroup.Item>
              {error && (
                <ListGroup.Item>
                  <Message variant="danger">{error}</Message>
                </ListGroup.Item>
              )}
              <ListGroup.Item>
                <Button className="w-100" disabled={loading || cart.cartItems.length === 0} onClick={placeOrderHandler}>
                  {loading ? 'Placing order...' : 'Place order'}
                </Button>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default PlaceOrderScreen;
