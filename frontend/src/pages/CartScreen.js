import React from 'react';
import { Row, Col, ListGroup, Form, Button, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, calcCartPrices } from '../redux/slices/cartSlice';
import Message from '../components/common/Message';

const CartScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);
  const { itemsPrice } = calcCartPrices(cartItems);
  const itemCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Row className="g-4">
      <Col md={8}>
        <h1 className="h3 mb-3">Shopping cart</h1>
        {cartItems.length === 0 ? (
          <Message>
            Your cart is empty. <Link to="/">Go shopping</Link>
          </Message>
        ) : (
          <ListGroup>
            {cartItems.map((item) => (
              <ListGroup.Item key={item.product}>
                <Row className="align-items-center g-2">
                  <Col xs={3} md={2}>
                    <img src={item.image} alt={item.name} className="cart-thumb" />
                  </Col>
                  <Col xs={9} md={4}>
                    <Link to={`/product/${item.product}`}>{item.name}</Link>
                  </Col>
                  <Col xs={4} md={2}>${item.price.toFixed(2)}</Col>
                  <Col xs={5} md={2}>
                    <Form.Select
                      size="sm"
                      value={item.qty}
                      aria-label={`Quantity for ${item.name}`}
                      onChange={(e) => dispatch(addToCart({ ...item, qty: Number(e.target.value) }))}
                    >
                      {[...Array(Math.min(item.countInStock, 10)).keys()].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </Form.Select>
                  </Col>
                  <Col xs={3} md={2} className="text-end">
                    <Button variant="outline-danger" size="sm" onClick={() => dispatch(removeFromCart(item.product))}>
                      Remove
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Col>
      <Col md={4}>
        <Card>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <h2 className="h5">Subtotal ({itemCount} items)</h2>
              <span className="fs-4 fw-bold">${itemsPrice.toFixed(2)}</span>
            </ListGroup.Item>
            <ListGroup.Item>
              <Button className="w-100" disabled={cartItems.length === 0} onClick={() => navigate('/login?redirect=/shipping')}>
                Proceed to checkout
              </Button>
            </ListGroup.Item>
          </ListGroup>
        </Card>
      </Col>
    </Row>
  );
};

export default CartScreen;
