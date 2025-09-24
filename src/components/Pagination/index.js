import React from "react"

const Pagination = ({ totalUsers, usersPerPage, currentPage, setCurrentPage, setUsersPerPage }) => {
  const totalPages = Math.ceil(totalUsers / usersPerPage)

  return (
    <div className="pagination-container">
      <div>
        <label htmlFor="usersPerPage">Users per page: </label>
        <select
          id="usersPerPage"
          className="pagination-select"
          value={usersPerPage}
          onChange={(e) => setUsersPerPage(Number(e.target.value))}
        >
          {[5, 10, 25, 50, 100].map(size => (
            <option key={size} value={size}>{size}</option>
          ))}
        </select>
      </div>

      <div className="pagination-buttons">
        <button
          className="pagination-button"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>
        <span className="pagination-info">{currentPage} / {totalPages}</span>
        <button
          className="pagination-button"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>

  )
}

export default Pagination
