import React, { useEffect } from 'react';
import { Row, Col, Form } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts, fetchCategories } from '../redux/slices/productSlice';
import ProductCard from '../components/common/ProductCard';
import Paginate from '../components/common/Paginate';
import Loader from '../components/common/Loader';
import Message from '../components/common/Message';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const page = Number(searchParams.get('page')) || 1;

  const { list, pages, count, categories, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchProducts({ keyword, category, page }));
  }, [dispatch, keyword, category, page]);

  // Update one search parameter and reset to page 1 unless the page itself changes
  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {!keyword && !category && page === 1 && (
        <div className="hero">
          <h1>Welcome to ShopHub</h1>
          <p className="lead mb-0">Phones, laptops, watches and more. Free shipping on orders over $100.</p>
        </div>
      )}

      <Row className="align-items-center mb-3 g-2">
        <Col>
          <h2 className="h4 mb-0">
            {keyword ? `Results for "${keyword}"` : category || 'Latest products'}
            {!loading && <small className="text-muted ms-2">({count})</small>}
          </h2>
        </Col>
        <Col xs="auto">
          <Form.Select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => updateParam('category', e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : list.length === 0 ? (
        <Message>No products found.</Message>
      ) : (
        <>
          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {list.map((product) => (
              <Col key={product._id}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
          <Paginate page={page} pages={pages} onChange={(p) => updateParam('page', String(p))} />
        </>
      )}
    </>
  );
};

export default HomeScreen;
