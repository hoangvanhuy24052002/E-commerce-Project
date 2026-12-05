import React, { useEffect } from 'react';
import { Table, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyOrders } from '../../redux/slices/orderSlice';
import Loader from '../common/Loader';
import Message from '../common/Message';

const OrderHistoryScreen = () => {
  const dispatch = useDispatch();
  const { myOrders, myOrdersLoading, myOrdersError } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  return (
    <>
      <h1 className="h3 mb-3">My orders</h1>
      {myOrdersLoading ? (
        <Loader />
      ) : myOrdersError ? (
        <Message variant="danger">{myOrdersError}</Message>
      ) : myOrders.length === 0 ? (
        <Message>
          You haven't placed any orders yet. <Link to="/">Start shopping</Link>
        </Message>
      ) : (
        <Table striped hover responsive className="bg-white">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Total</th>
              <th>Paid</th>
              <th>Delivered</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {myOrders.map((order) => (
              <tr key={order._id}>
                <td className="text-muted small">{order._id.slice(-8)}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>${order.totalPrice.toFixed(2)}</td>
                <td>{order.isPaid ? <Badge bg="success">Paid</Badge> : <Badge bg="secondary">No</Badge>}</td>
                <td>{order.isDelivered ? <Badge bg="success">Delivered</Badge> : <Badge bg="secondary">No</Badge>}</td>
                <td>
                  <Button as={Link} to={`/order/${order._id}`} size="sm" variant="outline-primary">
                    Details
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
};

export default OrderHistoryScreen;
