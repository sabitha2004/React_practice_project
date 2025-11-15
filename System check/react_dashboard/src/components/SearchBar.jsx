import React from 'react';
import { Form } from 'react-bootstrap';

export default function SearchBar({ search, setSearch }) {
  return (
    <Form>
      <Form.Control
        type="text"
        placeholder="Search..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="mb-2"
      />
    </Form>
  );
}
