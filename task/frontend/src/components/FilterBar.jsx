import React from "react";

function FilterBar({ filter, setFilter }) {
  return (
    <div className="filter-bar">

      <input
        type="text"
        placeholder="Filter by symbol"
        value={filter}
        onChange={(e) => setFilter(e.target.value.toUpperCase())}
      />

      {filter && (
        <button onClick={() => setFilter("")}>
          Clear
        </button>
      )}

    </div>
  );
}

export default FilterBar;