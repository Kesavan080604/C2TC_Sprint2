import React, { useState, useEffect } from 'react';
import './App.css';
import CollegeForm from './components/EmployeeForm';
import CollegeList from './components/EmployeeList';

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await fetch('/employee');
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  return (
    <div className="App">
      <h1>Employee Management System</h1>
      <CollegeForm
        fetchColleges={fetchEmployees}
        editingCollege={editingEmployee}
        setEditingCollege={setEditingEmployee}
      />
      <CollegeList
        colleges={employees}
        fetchColleges={fetchEmployees}
        setEditingCollege={setEditingEmployee}
      />
    </div>
  );
};

export default App;
