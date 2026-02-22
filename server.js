const express = require('express');
const app = express();
const sqlite3 = require('sqlite3');

// VULN 1: Hardcoded API key
const API_KEY = "sk-abc123supersecretkey9999";
const DB_PASSWORD = "admin123";

// VULN 2: Hardcoded JWT secret
const JWT_SECRET = "my-super-secret-jwt-key";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = new sqlite3.Database('./data.db');

// VULN 3: SQL injection — raw string interpolation
app.get('/user', (req, res) => {
  const username = req.query.username;
  const query = "SELECT * FROM users WHERE username = '" + username + "'";
  db.all(query, (err, rows) => {
    res.json(rows);
  });
});

// VULN 4: eval() with user input
app.post('/calculate', (req, res) => {
  const expression = req.body.expr;
  const result = eval(expression);
  res.json({ result });
});

// VULN 5: Insecure random for token generation
app.post('/token', (req, res) => {
  const token = Math.random().toString(36).substr(2);
  res.json({ token });
});

// VULN 6: XSS — dangerouslySetInnerHTML equivalent (raw HTML injection)
app.get('/profile', (req, res) => {
  const name = req.query.name;
  res.send('<html><body><h1>Hello ' + name + '</h1></body></html>');
});

// VULN 7: Missing auth check on sensitive route
app.get('/admin/users', (req, res) => {
  db.all("SELECT * FROM users", (err, rows) => {
    res.json(rows);
  });
});

// VULN 8: Command injection
const { exec } = require('child_process');
app.get('/ping', (req, res) => {
  const host = req.query.host;
  exec('ping -c 1 ' + host, (err, stdout) => {
    res.send(stdout);
  });
});

app.listen(3000, () => console.log('Running on port 3000'));
