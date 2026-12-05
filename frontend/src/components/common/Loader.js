import React from 'react';
import { Spinner } from 'react-bootstrap';

const Loader = () => (
  <div className="d-flex justify-content-center my-5">
    <Spinner animation="border" role="status" style={{ width: 56, height: 56 }}>
      <span className="visually-hidden">Loading...</span>
    </Spinner>
  </div>
);

export default Loader;
