const { db } = require('../database');

class Employee {
  static getAll(callback) {
    const sql = 'SELECT * FROM employees ORDER BY created_at DESC';
    db.all(sql, [], callback);
  }

  static getByDepartment(department, callback) {
    const sql = 'SELECT * FROM employees WHERE department = ? ORDER BY created_at DESC';
    db.all(sql, [department], callback);
  }

  static getById(id, callback) {
    const sql = 'SELECT * FROM employees WHERE id = ?';
    db.get(sql, [id], callback);
  }

  static create(employeeData, callback) {
    const { name, email, department, role, hire_date } = employeeData;
    const sql = `
      INSERT INTO employees (name, email, department, role, hire_date)
      VALUES (?, ?, ?, ?, ?)
    `;
    db.run(sql, [name, email, department, role, hire_date], function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id: this.lastID, ...employeeData });
      }
    });
  }

  static update(id, employeeData, callback) {
    const { name, email, department, role, hire_date } = employeeData;
    const sql = `
      UPDATE employees
      SET name = ?, email = ?, department = ?, role = ?, hire_date = ?
      WHERE id = ?
    `;
    db.run(sql, [name, email, department, role, hire_date, id], function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id, ...employeeData });
      }
    });
  }

  static delete(id, callback) {
    const sql = 'DELETE FROM employees WHERE id = ?';
    db.run(sql, [id], callback);
  }
}

module.exports = Employee;
