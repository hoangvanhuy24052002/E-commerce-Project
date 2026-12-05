import React from 'react';
import { Pagination } from 'react-bootstrap';

// onChange(page) is called when a page number is clicked
const Paginate = ({ page, pages, onChange }) => {
  if (pages <= 1) return null;
  return (
    <Pagination className="justify-content-center mt-4">
      {[...Array(pages).keys()].map((x) => (
        <Pagination.Item key={x + 1} active={x + 1 === page} onClick={() => onChange(x + 1)}>
          {x + 1}
        </Pagination.Item>
      ))}
    </Pagination>
  );
};

export default Paginate;
