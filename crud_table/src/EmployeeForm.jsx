import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/employees';

const styles = {
  formContainer: {
    border: '1px solid #ccc',
    padding: 20,
    marginBottom: 20,
    borderRadius: 5,
    boxShadow: '0 1px 6px rgba(0,0,0,0.1)',
  },
  formTitle: {
    marginBottom: 15,
  },
  field: {
    marginBottom: 15,
  },
  label: {
    display: 'block',
    marginBottom: 5,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: 8,
    boxSizing: 'border-box',
    borderRadius: 4,
    border: '1px solid #aaa',
  },
  buttonGroup: {
    marginTop: 10,
  },
  button: {
    padding: '8px 16px',
    marginRight: 10,
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
  },
  submitBtn: {
    backgroundColor: '#007BFF',
    color: 'white',
  },
  cancelBtn: {
    backgroundColor: '#6c757d',
    color: 'white',
  },
};

const EmployeeForm = ({ employee, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');

  useEffect(() => {
    if (employee) {
      setName(employee.name);
      setEmail(employee.email);
      setDepartment(employee.department);
    } else {
      setName('');
      setEmail('');
      setDepartment('');
    }
  }, [employee]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const empData = { name, email, department };

    if (employee) {
      await fetch(`${API_URL}/${employee.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(empData),
      });
    } else {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(empData),
      });
    }

    onClose();
  };

  return (
    <div style={styles.formContainer}>
      <h3 style={styles.formTitle}>{employee ? 'Edit Employee' : 'Add Employee'}</h3>
      <form onSubmit={handleSubmit}>
        <div style={styles.field}>
          <label style={styles.label}>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Department:</label>
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.buttonGroup}>
          <button type="submit" style={{ ...styles.button, ...styles.submitBtn }}>
            {employee ? 'Update' : 'Add'}
          </button>
          <button type="button" onClick={onClose} style={{ ...styles.button, ...styles.cancelBtn }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
