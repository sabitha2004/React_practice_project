import React from 'react';
import { Table } from 'react-bootstrap';

export default function DataTable({ type, data }) {
  if (type === 'users') {
    return (
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Company</th>
          </tr>
        </thead>
        <tbody>
          {data.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.company.name}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    );
  } else if (type === 'todos') {
    return (
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>User ID</th>
            <th>Title</th>
            <th>Completed</th>
          </tr>
        </thead>
        <tbody>
          {data.map(t => (
            <tr key={t.id}>
              <td>{t.userId}</td>
              <td>{t.title}</td>
              <td>{t.completed ? 'Yes' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    );
  }
  return null;
}
