// src/components/auth/Login.js
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Form, Button, Row, Col, Alert, Card } from 'react-bootstrap';
import { login, clearError } from '../../redux/slices/authSlice';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/dashboard';

  const { loading, error, userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo) navigate(redirect, { replace: true });
  }, [userInfo, navigate, redirect]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <Row className="justify-content-center mt-4">
      <Col xs={12} md={6} lg={5}>
        <Card className="p-4 shadow-sm border-0">
          <h1 className="h3 mb-3">Sign in</h1>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={submitHandler}>
            <Form.Group controlId="email" className="mb-3">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </Form.Group>
            <Form.Group controlId="password" className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </Form.Group>
            <Button type="submit" className="w-100" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </Form>
          <div className="mt-3 small">
            New customer? <Link to={`/register?redirect=${encodeURIComponent(redirect)}`}>Create an account</Link>
          </div>
          <div className="mt-2 small text-muted">
            Demo login: customer@example.com / customer123 (admin: admin@example.com / admin123)
          </div>
        </Card>
      </Col>
    </Row>
  );
};

export default Login;
