import { useState } from "react";
import { FaSort } from "react-icons/fa";

const UserList = ({ users, onEdit, onDelete, onSort }) => {
  const [activeSortField, setActiveSortField] = useState("id"); // default sorted column

  const columns = [
    { field: "id", label: "ID" },
    { field: "firstName", label: "First Name" },
    { field: "lastName", label: "Last Name" },
    { field: "email", label: "Email" },
    { field: "department", label: "Department" },
  ];

  const handleSort = (field) => {
    setActiveSortField(field); // set the active column
    onSort(field); // notify parent
  };

  return (
    <table className="table-container">
      <thead>
        <tr>
          {columns.map(({ field, label }) => (
            <th
              key={field}
              className={`table-header ${activeSortField === field ? "active-sort" : ""}`}
              onClick={() => handleSort(field)}
            >
              {label}{" "}
              <FaSort
                className={`sort-icon ${activeSortField === field ? "active-sort-icon" : ""}`}
              />
            </th>
          ))}
          <th className="table-header">Actions</th>
        </tr>
      </thead>

      <tbody>
        {users.length > 0 ? (
          users.map((user) => (
            <tr key={user.id}>
              <td className="table-cell">{user.id}</td>
              <td className="table-cell">{user.firstName || user.name?.split(" ")[0]}</td>
              <td className="table-cell">{user.lastName || user.name?.split(" ")[1] || ""}</td>
              <td className="table-cell">{user.email}</td>
              <td className="table-cell">{user.department || "N/A"}</td>
              <td className="table-cell">
                <button className="action-button" onClick={() => onEdit(user)}>
                  Edit
                </button>
                <button className="action-button" onClick={() => onDelete(user.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td className="table-cell" colSpan="6">
              No Users Found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default UserList;
