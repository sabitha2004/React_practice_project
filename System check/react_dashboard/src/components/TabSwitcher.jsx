import React from 'react';
import { ButtonGroup, Button } from 'react-bootstrap';

export default function TabSwitcher({ activeTab, setActiveTab }) {
  return (
    <ButtonGroup>
      <Button variant={activeTab === 'users' ? 'info' : 'outline-info'} onClick={() => setActiveTab('users')}>Users</Button>
      <Button variant={activeTab === 'todos' ? 'info' : 'outline-info'} onClick={() => setActiveTab('todos')}>Todos</Button>
    </ButtonGroup>
  );
}
