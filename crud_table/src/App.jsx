import React, { useEffect, useState } from 'react';
import EmployeeForm from './EmployeeForm';

const API_URL = 'http://localhost:5000/employees';

const styles = {
  container: {
    maxWidth: 900,
    margin: 'auto',
    padding: 20,
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    marginBottom: 15,
    padding: '8px 16px',
    backgroundColor: '#007BFF',
    border: 'none',
    color: 'white',
    borderRadius: 4,
    cursor: 'pointer',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  th: {
    backgroundColor: '#f4f4f4',
    padding: 12,
    borderBottom: '1px solid #ddd',
    textAlign: 'left',
  },
  td: {
    padding: 12,
    borderBottom: '1px solid #ddd',
  },
  actionBtn: {
    marginRight: 8,
    padding: '6px 10px',
    border: 'none',
    borderRadius: 3,
    cursor: 'pointer',
  },
  editBtn: {
    backgroundColor: '#28a745',
    color: 'white',
  },
  deleteBtn: {
    backgroundColor: '#dc3545',
    color: 'white',
  },
  noData: {
    textAlign: 'center',
    padding: 20,
    color: '#555',
  },
};

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchEmployees = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure want to delete this employee?')) {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchEmployees();
    }
  };

  const handleEdit = (emp) => {
    setEditingEmployee(emp);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    fetchEmployees();
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Employee Directory</h2>
      <button style={styles.button} onClick={handleAdd}>Add Employee</button>

      {showForm && <EmployeeForm employee={editingEmployee} onClose={handleFormClose} />}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Department</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="5" style={styles.noData}>No employees found</td>
            </tr>
          ) : (
            employees.map(emp => (
              <tr key={emp.id}>
                <td style={styles.td}>{emp.id}</td>
                <td style={styles.td}>{emp.name}</td>
                <td style={styles.td}>{emp.email}</td>
                <td style={styles.td}>{emp.department}</td>
                <td style={styles.td}>
                  <button
                    style={{ ...styles.actionBtn, ...styles.editBtn }}
                    onClick={() => handleEdit(emp)}
                  >
                    Edit
                  </button>
                  <button
                    style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default App;
