import React, { useState, useEffect } from 'react';
import './CollegeForm.css';

const CollegeForm = ({ fetchColleges, editingCollege, setEditingCollege }) => {
  // NOTE: keep file name to avoid changing imports elsewhere. The component will handle Employee data.
  const [employeeId, setEmployeeId] = useState('');
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [department, setDepartment] = useState('');
  const [salary, setSalary] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorDetails, setErrorDetails] = useState('');

  useEffect(() => {
    if (editingCollege) {
      // backend returns employee objects; map fields if editingCollege was set from EmployeeList
      setEmployeeId(editingCollege.employeeId || '');
      setName(editingCollege.name || '');
      setDesignation(editingCollege.designation || '');
      setDepartment(editingCollege.department || '');
      setSalary(editingCollege.salary || '');
      setEmail(editingCollege.email || '');
      setPhone(editingCollege.phone || '');
    } else {
      setEmployeeId('');
      setName('');
      setDesignation('');
      setDepartment('');
      setSalary('');
      setEmail('');
      setPhone('');
    }
  }, [editingCollege]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // For new employees, omit the ID so backend auto-generates it
    let employee;
    if (editingCollege) {
      // Update mode: include ID
      employee = {
        employeeId: Number(employeeId),
        name,
        designation,
        department,
        salary: salary ? Number(salary) : 0,
        email,
        phone,
      };
    } else {
      // Create mode: explicitly exclude employeeId
      employee = {};
      if (name) employee.name = name;
      if (designation) employee.designation = designation;
      if (department) employee.department = department;
      if (salary) employee.salary = Number(salary);
      if (email) employee.email = email;
      if (phone) employee.phone = phone;
    }

    setStatusMsg('Saving...');
    setErrorDetails('');
    
    console.log('Submitting employee:', JSON.stringify(employee, null, 2));
    
    try {
      let response;
      if (editingCollege) {
        response = await fetch(`/employee/${employeeId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(employee),
        });
      } else {
        response = await fetch('/employee', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(employee),
        });
      }

      if (!response.ok) {
        let bodyText = '';
        try {
          const ct = response.headers.get('content-type') || '';
          if (ct.includes('application/json')) {
            const data = await response.json();
            bodyText = JSON.stringify(data);
          } else {
            bodyText = await response.text();
          }
        } catch (e) {
          bodyText = response.statusText || String(response.status);
        }
        const errMsg = `HTTP ${response.status} - ${bodyText}`;
        throw new Error(errMsg);
      }

      fetchColleges();
      setEditingCollege(null);
      setEmployeeId('');
      setName('');
      setDesignation('');
      setDepartment('');
      setSalary('');
      setEmail('');
      setPhone('');
      setStatusMsg('Saved successfully');
      setErrorDetails('');
    } catch (error) {
      console.error('Error saving employee:', error);
      setStatusMsg('Error saving employee');
      setErrorDetails(error.message || String(error));
    }
  };

  return (
    <div className="form-container">
      <h2>{editingCollege ? 'Edit Employee' : 'Add Employee'}</h2>
      <form onSubmit={handleSubmit}>
        {editingCollege && (
          <input
            type="number"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            placeholder="Employee ID"
            disabled
          />
        )}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          required
        />
        <input
          type="text"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
          placeholder="Designation"
        />
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Department"
        />
        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          placeholder="Salary"
          step="0.01"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone"
        />
        <button type="submit">{editingCollege ? 'Update Employee' : 'Add Employee'}</button>
      </form>
      {statusMsg && <div className="status-msg">{statusMsg}</div>}
      {errorDetails && <pre className="error-details">{errorDetails}</pre>}
    </div>
  );
};

export default CollegeForm;
