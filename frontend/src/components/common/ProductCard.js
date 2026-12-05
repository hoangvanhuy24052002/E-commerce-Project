import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Rating from './Rating';

const ProductCard = ({ product }) => (
  <Card className="product-card">
    <Link to={`/product/${product._id}`}>
      <Card.Img variant="top" src={product.image} alt={product.name} loading="lazy" />
    </Link>
    <Card.Body className="d-flex flex-column">
      <Link to={`/product/${product._id}`}>
        <Card.Title>{product.name}</Card.Title>
      </Link>
      <Rating value={product.rating} text={`${product.numReviews} reviews`} />
      <div className="d-flex justify-content-between align-items-center mt-auto pt-2">
        <span className="fs-5 fw-bold">${product.price.toFixed(2)}</span>
        <small className="text-muted">{product.category}</small>
      </div>
    </Card.Body>
  </Card>
);

export default ProductCard;
