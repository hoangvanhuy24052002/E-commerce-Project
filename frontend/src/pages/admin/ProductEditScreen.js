import React, { useEffect, useState } from 'react';
import { Form, Button, Row, Col, Card } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../../utils/api';
import Loader from '../../components/common/Loader';
import Message from '../../components/common/Message';

const FIELDS = [
  ['name', 'Name', 'text'],
  ['price', 'Price (USD)', 'number'],
  ['image', 'Image URL', 'url'],
  ['brand', 'Brand', 'text'],
  ['category', 'Category', 'text'],
  ['countInStock', 'Count in stock', 'number'],
];

const ProductEditScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then(({ data }) => setForm(data))
      .catch((err) => setError(getErrorMessage(err)));
  }, [id]);

  const onChange = (e) => {
    const { name, value, type } = e.target;
    setForm({ ...form, [name]: type === 'number' ? Number(value) : value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const { name, price, image, brand, category, countInStock, description } = form;
      await api.put(`/products/${id}`, { name, price, image, brand, category, countInStock, description });
      navigate('/admin');
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  };

  if (!form) return error ? <Message variant="danger">{error}</Message> : <Loader />;

  return (
    <>
      <Link to="/admin" className="btn btn-light mb-3">
        ← Back to admin
      </Link>
      <Row className="g-4">
        <Col md={7}>
          <Card className="p-4 shadow-sm border-0">
            <h1 className="h3 mb-3">Edit product</h1>
            {error && <Message variant="danger">{error}</Message>}
            <Form onSubmit={submitHandler}>
              {FIELDS.map(([name, label, type]) => (
                <Form.Group key={name} controlId={name} className="mb-3">
                  <Form.Label>{label}</Form.Label>
                  <Form.Control
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={onChange}
                    min={type === 'number' ? 0 : undefined}
                    step={name === 'price' ? '0.01' : undefined}
                    required
                  />
                </Form.Group>
              ))}
              <Form.Group controlId="description" className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control as="textarea" rows={4} name="description" value={form.description} onChange={onChange} required />
              </Form.Group>
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save product'}
              </Button>
            </Form>
          </Card>
        </Col>
        <Col md={5}>
          <Card className="p-3 shadow-sm border-0">
            <small className="text-muted mb-2">Image preview</small>
            <img src={form.image} alt={form.name} className="product-image" />
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default ProductEditScreen;
