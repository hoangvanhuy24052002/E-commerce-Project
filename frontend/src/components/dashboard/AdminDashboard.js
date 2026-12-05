import React, { useCallback, useEffect, useState } from 'react';
import { Tabs, Tab, Table, Button, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api, { getErrorMessage } from '../../utils/api';
import Loader from '../common/Loader';
import Message from '../common/Message';

// Loads data from an admin endpoint and gives back { data, loading, error, reload }
const useAdminList = (url) => {
  const [state, setState] = useState({ data: [], loading: true, error: null });
  const reload = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const { data } = await api.get(url);
      setState({ data, loading: false, error: null });
    } catch (error) {
      setState({ data: [], loading: false, error: getErrorMessage(error) });
    }
  }, [url]);
  useEffect(() => {
    reload();
  }, [reload]);
  return { ...state, reload };
};

const ProductsTab = () => {
  const navigate = useNavigate();
  const products = useAdminList('/products?pageSize=100');
  const [actionError, setActionError] = useState(null);
  const all = products.data.products || [];

  const createHandler = async () => {
    try {
      const { data } = await api.post('/products');
      navigate(`/admin/product/${data._id}/edit`);
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  };

  const deleteHandler = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      await api.delete(`/products/${product._id}`);
      products.reload();
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  };

  if (products.loading) return <Loader />;
  if (products.error) return <Message variant="danger">{products.error}</Message>;

  return (
    <>
      {actionError && <Message variant="danger">{actionError}</Message>}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className="text-muted">{all.length} products</span>
        <Button onClick={createHandler}>+ Create product</Button>
      </div>
      <Table striped hover responsive className="bg-white">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Brand</th>
            <th>Stock</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {all.map((p) => (
            <tr key={p._id}>
              <td>
                <Link to={`/product/${p._id}`}>{p.name}</Link>
              </td>
              <td>${p.price.toFixed(2)}</td>
              <td>{p.category}</td>
              <td>{p.brand}</td>
              <td>{p.countInStock}</td>
              <td className="text-nowrap">
                <Button as={Link} to={`/admin/product/${p._id}/edit`} size="sm" variant="outline-primary" className="me-2">
                  Edit
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => deleteHandler(p)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

const OrdersTab = () => {
  const orders = useAdminList('/orders');
  if (orders.loading) return <Loader />;
  if (orders.error) return <Message variant="danger">{orders.error}</Message>;
  if (orders.data.length === 0) return <Message>No orders yet.</Message>;

  return (
    <Table striped hover responsive className="bg-white">
      <thead>
        <tr>
          <th>Order</th>
          <th>Customer</th>
          <th>Date</th>
          <th>Total</th>
          <th>Paid</th>
          <th>Delivered</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {orders.data.map((o) => (
          <tr key={o._id}>
            <td className="text-muted small">{o._id.slice(-8)}</td>
            <td>{o.user?.name || 'Deleted user'}</td>
            <td>{new Date(o.createdAt).toLocaleDateString()}</td>
            <td>${o.totalPrice.toFixed(2)}</td>
            <td>{o.isPaid ? <Badge bg="success">Paid</Badge> : <Badge bg="secondary">No</Badge>}</td>
            <td>{o.isDelivered ? <Badge bg="success">Delivered</Badge> : <Badge bg="secondary">No</Badge>}</td>
            <td>
              <Button as={Link} to={`/order/${o._id}`} size="sm" variant="outline-primary">
                Details
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

const UsersTab = () => {
  const users = useAdminList('/users');
  const { userInfo } = useSelector((state) => state.auth);
  const [actionError, setActionError] = useState(null);

  const toggleAdmin = async (user) => {
    try {
      await api.put(`/users/${user._id}`, { isAdmin: !user.isAdmin });
      users.reload();
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  };

  const deleteHandler = async (user) => {
    if (!window.confirm(`Delete the account of ${user.name}?`)) return;
    try {
      await api.delete(`/users/${user._id}`);
      users.reload();
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  };

  if (users.loading) return <Loader />;
  if (users.error) return <Message variant="danger">{users.error}</Message>;

  return (
    <>
      {actionError && <Message variant="danger">{actionError}</Message>}
      <Table striped hover responsive className="bg-white">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Joined</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {users.data.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>
                <a href={`mailto:${u.email}`}>{u.email}</a>
              </td>
              <td>{u.isAdmin ? <Badge bg="primary">Admin</Badge> : 'Customer'}</td>
              <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              <td className="text-nowrap">
                {u._id !== userInfo._id && (
                  <>
                    <Button size="sm" variant="outline-primary" className="me-2" onClick={() => toggleAdmin(u)}>
                      {u.isAdmin ? 'Remove admin' : 'Make admin'}
                    </Button>
                    {!u.isAdmin && (
                      <Button size="sm" variant="outline-danger" onClick={() => deleteHandler(u)}>
                        Delete
                      </Button>
                    )}
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

const AdminDashboard = () => (
  <>
    <h1 className="h3 mb-3">Admin dashboard</h1>
    <Tabs defaultActiveKey="products" className="mb-3" mountOnEnter>
      <Tab eventKey="products" title="Products">
        <ProductsTab />
      </Tab>
      <Tab eventKey="orders" title="Orders">
        <OrdersTab />
      </Tab>
      <Tab eventKey="users" title="Users">
        <UsersTab />
      </Tab>
    </Tabs>
  </>
);

export default AdminDashboard;
