import React from 'react';
import SearchBox from '../../../../shared/search/SearchBox';

export default function Search() {
  return (
    <div className="zh-search-page">
      <h1>Search</h1>
      <SearchBox autoFocus />
    </div>
  );
}
