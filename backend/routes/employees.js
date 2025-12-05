const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');

router.get('/', (req, res) => {
  const { department } = req.query;
  
  if (department) {
    Employee.getByDepartment(department, (err, employees) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch employees', details: err.message });
      }
      res.json(employees);
    });
  } else {
    Employee.getAll((err, employees) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch employees', details: err.message });
      }
      res.json(employees);
    });
  }
});

router.get('/:id', (req, res) => {
  const { id } = req.params;
  
  Employee.getById(id, (err, employee) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch employee', details: err.message });
    }
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.json(employee);
  });
});

router.post('/', (req, res) => {
  const { name, email, department, role, hire_date } = req.body;
  
  if (!name || !email || !department || !role || !hire_date) {
    return res.status(400).json({ error: 'All fields are required: name, email, department, role, hire_date' });
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  
  Employee.create(req.body, (err, employee) => {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(409).json({ error: 'Email already exists' });
      }
      return res.status(500).json({ error: 'Failed to create employee', details: err.message });
    }
    res.status(201).json(employee);
  });
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, email, department, role, hire_date } = req.body;
  
  if (!name || !email || !department || !role || !hire_date) {
    return res.status(400).json({ error: 'All fields are required: name, email, department, role, hire_date' });
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  
  Employee.getById(id, (err, employee) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch employee', details: err.message });
    }
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    
    Employee.update(id, req.body, (err, updatedEmployee) => {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(409).json({ error: 'Email already exists' });
        }
        return res.status(500).json({ error: 'Failed to update employee', details: err.message });
      }
      res.json(updatedEmployee);
    });
  });
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  
  Employee.getById(id, (err, employee) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch employee', details: err.message });
    }
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    
    Employee.delete(id, (err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to delete employee', details: err.message });
      }
      res.status(204).send();
    });
  });
});

module.exports = router;
