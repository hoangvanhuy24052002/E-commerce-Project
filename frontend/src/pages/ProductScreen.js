import React, { useEffect, useState } from 'react';
import { Row, Col, ListGroup, Card, Button, Form } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductDetails } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import api, { getErrorMessage } from '../utils/api';
import Rating from '../components/common/Rating';
import Loader from '../components/common/Loader';
import Message from '../components/common/Message';

const ProductScreen = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { product, productLoading, productError } = useSelector((state) => state.products);
  const { userInfo } = useSelector((state) => state.auth);

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewMessage, setReviewMessage] = useState(null);

  useEffect(() => {
    dispatch(fetchProductDetails(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        countInStock: product.countInStock,
        qty,
      })
    );
    navigate('/cart');
  };

  const handleReview = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/products/${id}/reviews`, { rating, comment });
      setReviewMessage({ variant: 'success', text: 'Thanks! Your review was added.' });
      setRating(0);
      setComment('');
      dispatch(fetchProductDetails(id));
    } catch (error) {
      setReviewMessage({ variant: 'danger', text: getErrorMessage(error) });
    }
  };

  if (productLoading || (!product && !productError)) return <Loader />;
  if (productError) return <Message variant="danger">{productError}</Message>;
  if (product._id !== id) return <Loader />;

  return (
    <>
      <Link className="btn btn-light mb-3" to="/">
        ← Back
      </Link>
      <Row className="g-4">
        <Col md={6}>
          <img src={product.image} alt={product.name} className="product-image shadow-sm" />
        </Col>
        <Col md={3}>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <h1 className="h3">{product.name}</h1>
              <small className="text-muted">
                {product.brand} · {product.category}
              </small>
            </ListGroup.Item>
            <ListGroup.Item>
              <Rating value={product.rating} text={`${product.numReviews} reviews`} />
            </ListGroup.Item>
            <ListGroup.Item className="fs-4 fw-bold">${product.price.toFixed(2)}</ListGroup.Item>
            <ListGroup.Item>{product.description}</ListGroup.Item>
          </ListGroup>
        </Col>
        <Col md={3}>
          <Card>
            <ListGroup variant="flush">
              <ListGroup.Item className="d-flex justify-content-between">
                <span>Price</span>
                <strong>${product.price.toFixed(2)}</strong>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between">
                <span>Status</span>
                <span>{product.countInStock > 0 ? 'In stock' : 'Out of stock'}</span>
              </ListGroup.Item>
              {product.countInStock > 0 && (
                <ListGroup.Item className="d-flex justify-content-between align-items-center">
                  <span>Qty</span>
                  <Form.Select
                    size="sm"
                    style={{ width: 90 }}
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    aria-label="Quantity"
                  >
                    {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </Form.Select>
                </ListGroup.Item>
              )}
              <ListGroup.Item>
                <Button className="w-100" disabled={product.countInStock === 0} onClick={handleAddToCart}>
                  Add to cart
                </Button>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col md={6}>
          <h2 className="h4">Reviews</h2>
          {product.reviews.length === 0 && <Message>No reviews yet.</Message>}
          <ListGroup variant="flush">
            {product.reviews.map((review) => (
              <ListGroup.Item key={review._id}>
                <strong>{review.name}</strong>
                <Rating value={review.rating} />
                <small className="text-muted">{new Date(review.createdAt).toLocaleDateString()}</small>
                <p className="mb-0 mt-1">{review.comment}</p>
              </ListGroup.Item>
            ))}
            <ListGroup.Item>
              <h3 className="h5 mt-2">Write a review</h3>
              {reviewMessage && <Message variant={reviewMessage.variant}>{reviewMessage.text}</Message>}
              {userInfo ? (
                <Form onSubmit={handleReview}>
                  <Form.Group className="mb-2" controlId="rating">
                    <Form.Label>Rating</Form.Label>
                    <Form.Select value={rating} onChange={(e) => setRating(Number(e.target.value))} required>
                      <option value="">Select...</option>
                      <option value="1">1 – Poor</option>
                      <option value="2">2 – Fair</option>
                      <option value="3">3 – Good</option>
                      <option value="4">4 – Very good</option>
                      <option value="5">5 – Excellent</option>
                    </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-2" controlId="comment">
                    <Form.Label>Comment</Form.Label>
                    <Form.Control as="textarea" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} required />
                  </Form.Group>
                  <Button type="submit">Submit review</Button>
                </Form>
              ) : (
                <Message>
                  Please <Link to={`/login?redirect=/product/${id}`}>sign in</Link> to write a review.
                </Message>
              )}
            </ListGroup.Item>
          </ListGroup>
        </Col>
      </Row>
    </>
  );
};

export default ProductScreen;
