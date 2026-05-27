import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:8080/api/jobs';

function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    company: '',
    role: '',
    status: 'Applied',
    appliedDate: ''
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setJobs(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setForm({ company: '', role: '', status: 'Applied', appliedDate: '' });
    fetchJobs();
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchJobs();
  };

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>

      <div className="form-card">
        <h2>Add New Application</h2>
        <form onSubmit={handleSubmit}>
          <input name="company" placeholder="Company Name" value={form.company} onChange={handleChange} required />
          <input name="role" placeholder="Role" value={form.role} onChange={handleChange} required />
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Applied</option>
            <option>Interview</option>
            <option>Selected</option>
            <option>Rejected</option>
          </select>
          <input name="appliedDate" type="date" value={form.appliedDate} onChange={handleChange} required />
          <button type="submit">Add Application</button>
        </form>
      </div>

      <div className="table-card">
        <h2>My Applications</h2>
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id}>
                <td>{job.company}</td>
                <td>{job.role}</td>
                <td><span className={`badge ${job.status.toLowerCase()}`}>{job.status}</span></td>
                <td>{job.appliedDate}</td>
                <td><button className="delete-btn" onClick={() => handleDelete(job.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {jobs.length === 0 && <p className="empty">No applications yet. Add one above!</p>}
      </div>
    </div>
  );
}

export default App;