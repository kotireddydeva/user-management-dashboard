import React, { useState } from "react"

const SearchFilter = ({ onSearch }) => {
  const [searchText, setSearchText] = useState("")
  const [filterBy, setFilterBy] = useState("firstName")

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchText(value)
    onSearch(value, filterBy)
  }

  const handleFilterChange = (e) => {
    const newFilter = e.target.value
    setFilterBy(newFilter)
    onSearch(searchText, newFilter)
  }

  return (
    <div className="search-filter-container">
      <input
        className="search-input"
        type="text"
        placeholder={`Search by ${filterBy}...`}
        value={searchText}
        onChange={handleSearch}
      />

      <select
        className="filter-select"
        name="filterBy"
        value={filterBy}
        onChange={handleFilterChange}
      >
        <option value="firstName">First Name</option>
        <option value="lastName">Last Name</option>
        <option value="email">Email</option>
        <option value="department">Department</option>
      </select>
    </div>

  )
}

export default SearchFilter
