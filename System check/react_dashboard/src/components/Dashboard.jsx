import React, { useState } from 'react';
import TabSwitcher from './TabSwitcher';

const API_ENDPOINTS = {
  users: 'https://jsonplaceholder.typicode.com/users',
  todos: 'https://jsonplaceholder.typicode.com/todos'
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('users');
  return (
    <div>
      <TabSwitcher activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="mt-3">
        <TabContent apiUrl={API_ENDPOINTS[activeTab]} type={activeTab} />
      </div>
    </div>
  );
}

import { useFetch } from '../hooks/useFetch';
import SearchBar from './SearchBar';
import PaginationControls from './PaginationControls';
import Loader from './Loader';
import Error from './Error';
import DataTable from './DataTable';
import { usePrevious } from '../hooks/usePrevious';

function TabContent({ apiUrl, type }) {
  const { data, loading, error } = useFetch(apiUrl);
  const [search, setSearch] = useState('');
  const previousSearch = usePrevious(search);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;


const filteredData = data.filter(item =>
  type === 'users'
    ? (item.name && item.name.toLowerCase().includes(search.toLowerCase()))
    : (item.title && item.title.toLowerCase().includes(search.toLowerCase()))
);

  const totalItems = filteredData.length;
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div>
      <SearchBar search={search} setSearch={setSearch} />
      <div className="mb-2">Previous search: <i>{previousSearch || 'None'}</i></div>
      {loading && <Loader />}
      {error && <Error message={error} />}
      {!loading && !error && (
        <>
          <DataTable type={type} data={paginatedData} />
          <PaginationControls
            currentPage={currentPage}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            setCurrentPage={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}
