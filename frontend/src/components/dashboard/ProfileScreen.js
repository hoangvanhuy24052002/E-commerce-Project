import React, { useEffect, useState } from 'react';
import { Form, Button, Row, Col, Card, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserProfile, clearError } from '../../redux/slices/authSlice';

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const { userInfo, loading, error, success } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: userInfo?.name || '', email: userInfo?.email || '', password: '', confirmPassword: '' });
  const [localError, setLocalError] = useState(null);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = (e) => {
    e.preventDefault();
    if (form.password && form.password !== form.confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }
    setLocalError(null);
    const update = { name: form.name, email: form.email };
    if (form.password) update.password = form.password;
    dispatch(updateUserProfile(update));
    setForm({ ...form, password: '', confirmPassword: '' });
  };

  return (
    <Row className="justify-content-center">
      <Col xs={12} md={7} lg={6}>
        <Card className="p-4 shadow-sm border-0">
          <h1 className="h3 mb-3">My profile</h1>
          {(localError || error) && <Alert variant="danger">{localError || error}</Alert>}
          {success && <Alert variant="success">Profile updated</Alert>}
          <Form onSubmit={submitHandler}>
            <Form.Group controlId="name" className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control name="name" value={form.name} onChange={onChange} required />
            </Form.Group>
            <Form.Group controlId="email" className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" name="email" value={form.email} onChange={onChange} required />
            </Form.Group>
            <Form.Group controlId="password" className="mb-3">
              <Form.Label>New password (leave blank to keep the current one)</Form.Label>
              <Form.Control type="password" name="password" value={form.password} onChange={onChange} />
            </Form.Group>
            <Form.Group controlId="confirmPassword" className="mb-3">
              <Form.Label>Confirm new password</Form.Label>
              <Form.Control type="password" name="confirmPassword" value={form.confirmPassword} onChange={onChange} />
            </Form.Group>
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'Save changes'}
            </Button>
          </Form>
        </Card>
      </Col>
    </Row>
  );
};

export default ProfileScreen;
