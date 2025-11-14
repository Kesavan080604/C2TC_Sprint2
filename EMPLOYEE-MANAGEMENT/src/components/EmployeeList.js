import React from 'react';
import './CollegeList.css';

const CollegeList = ({ colleges, fetchColleges, setEditingCollege }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`/employee/${id}`, { method: 'DELETE' });
      fetchColleges();
    } catch (error) {
      console.error('Error deleting employee:', error);
    }
  };

  return (
    <div className="college-list-container">
      <h2>Employee Records</h2>
      {colleges.length === 0 ? (
        <p className="no-data">No employees available.</p>
      ) : (
        <>
          <div className="college-grid">
            {colleges.map((emp) => (
              <div key={emp.employeeId} className="college-card">
                <div className="college-details">
                  <h3>{emp.name}</h3>
                  <p><strong>ID:</strong> {emp.employeeId}</p>
                  <p><strong>Designation:</strong> {emp.designation}</p>
                  <p><strong>Department:</strong> {emp.department}</p>
                  <p><strong>Salary:</strong> {emp.salary}</p>
                  <p><strong>Email:</strong> {emp.email}</p>
                  <p><strong>Phone:</strong> {emp.phone}</p>
                </div>
                <div className="card-buttons">
                  <button className="edit-btn" onClick={() => setEditingCollege(emp)}>
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(emp.employeeId)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="table-container">
            <h2>Employee Database Table</h2>
            <table className="college-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Designation</th>
                  <th>Department</th>
                  <th>Salary</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {colleges.map((emp) => (
                  <tr key={emp.employeeId}>
                    <td>{emp.employeeId}</td>
                    <td>{emp.name}</td>
                    <td>{emp.designation}</td>
                    <td>{emp.department}</td>
                    <td>{emp.salary}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td className="table-actions">
                      <button className="table-edit-btn" onClick={() => setEditingCollege(emp)}>
                        Edit
                      </button>
                      <button className="table-delete-btn" onClick={() => handleDelete(emp.employeeId)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default CollegeList;
