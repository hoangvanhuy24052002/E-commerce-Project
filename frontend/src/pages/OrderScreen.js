import React, { useEffect, useState } from 'react';
import { Row, Col, ListGroup, Card, Button, Badge } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { fetchOrderDetails, payOrder, deliverOrder } from '../redux/slices/orderSlice';
import api from '../utils/api';
import Loader from '../components/common/Loader';
import Message from '../components/common/Message';

const formatDate = (value) => new Date(value).toLocaleString();

const OrderScreen = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { order, loading, error, actionLoading, actionError } = useSelector((state) => state.orders);
  const { userInfo } = useSelector((state) => state.auth);

  // null = still checking, '' = PayPal not configured (use demo payment)
  const [paypalClientId, setPaypalClientId] = useState(null);

  useEffect(() => {
    dispatch(fetchOrderDetails(id));
  }, [dispatch, id]);

  useEffect(() => {
    api
      .get('/config/paypal')
      .then(({ data }) => setPaypalClientId(data.clientId || ''))
      .catch(() => setPaypalClientId(''));
  }, []);

  if (loading || !order || order._id !== id) return error ? <Message variant="danger">{error}</Message> : <Loader />;

  const isOwner = order.user?._id === userInfo?._id;
  const { address, city, postalCode, country } = order.shippingAddress;

  const handleDemoPayment = () => dispatch(payOrder({ id, paymentResult: { status: 'DEMO_PAYMENT' } }));

  return (
    <>
      <h1 className="h3 mb-3">Order {order._id}</h1>
      <Row className="g-4">
        <Col md={8}>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <h2 className="h5">Shipping</h2>
              <p className="mb-1">
                <strong>{order.user?.name}</strong> · {order.user?.email}
              </p>
              <p className="mb-2">
                {address}, {city} {postalCode}, {country}
              </p>
              {order.isDelivered ? (
                <Message variant="success">Delivered on {formatDate(order.deliveredAt)}</Message>
              ) : (
                <Message variant="warning">Not delivered yet</Message>
              )}
            </ListGroup.Item>
            <ListGroup.Item>
              <h2 className="h5">Payment</h2>
              {order.isPaid ? (
                <Message variant="success">Paid on {formatDate(order.paidAt)}</Message>
              ) : (
                <Message variant="warning">Not paid yet</Message>
              )}
            </ListGroup.Item>
            <ListGroup.Item>
              <h2 className="h5">Items</h2>
              <ListGroup variant="flush">
                {order.orderItems.map((item) => (
                  <ListGroup.Item key={item._id}>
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
              <ListGroup.Item className="d-flex justify-content-between align-items-center">
                <h2 className="h5 mb-0">Summary</h2>
                <Badge bg={order.isPaid ? 'success' : 'secondary'}>{order.isPaid ? 'Paid' : 'Unpaid'}</Badge>
              </ListGroup.Item>
              {[
                ['Items', order.itemsPrice],
                ['Shipping', order.shippingPrice],
                ['Tax', order.taxPrice],
              ].map(([label, value]) => (
                <ListGroup.Item key={label} className="d-flex justify-content-between">
                  <span>{label}</span>
                  <span>${value.toFixed(2)}</span>
                </ListGroup.Item>
              ))}
              <ListGroup.Item className="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span>${order.totalPrice.toFixed(2)}</span>
              </ListGroup.Item>

              {actionError && (
                <ListGroup.Item>
                  <Message variant="danger">{actionError}</Message>
                </ListGroup.Item>
              )}

              {!order.isPaid && isOwner && (
                <ListGroup.Item>
                  {paypalClientId === null || actionLoading ? (
                    <Loader />
                  ) : paypalClientId ? (
                    // PayPal sandbox: test accounts and fake money, no real payment is taken
                    <PayPalScriptProvider options={{ clientId: paypalClientId, currency: 'USD' }}>
                      <PayPalButtons
                        style={{ layout: 'vertical' }}
                        createOrder={(data, actions) =>
                          actions.order.create({
                            purchase_units: [{ amount: { value: order.totalPrice.toFixed(2) } }],
                          })
                        }
                        onApprove={async (data, actions) => {
                          const details = await actions.order.capture();
                          dispatch(payOrder({ id, paymentResult: details }));
                        }}
                      />
                    </PayPalScriptProvider>
                  ) : (
                    <>
                      <Button className="w-100" onClick={handleDemoPayment}>
                        Pay now (demo)
                      </Button>
                      <small className="text-muted d-block mt-2">
                        Demo mode: no real payment is taken. Add a PayPal sandbox client ID on the server to enable PayPal.
                      </small>
                    </>
                  )}
                </ListGroup.Item>
              )}

              {userInfo?.isAdmin && order.isPaid && !order.isDelivered && (
                <ListGroup.Item>
                  <Button variant="success" className="w-100" disabled={actionLoading} onClick={() => dispatch(deliverOrder(id))}>
                    Mark as delivered
                  </Button>
                </ListGroup.Item>
              )}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default OrderScreen;
