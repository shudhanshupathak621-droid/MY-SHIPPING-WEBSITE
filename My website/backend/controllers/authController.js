const bcrypt = require('bcrypt');
const User = require('../models/User');

const signup = (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: 'All fields are required' });

  User.findByEmail(email, async (err, results) => {
    if (err) return res.status(500).json({ message: err });
    if (results.length > 0) return res.status(400).json({ message: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    User.create(name, email, hashedPassword, (err, result) => {
      if (err) return res.status(500).json({ message: err });
      res.status(201).json({ message: 'User created successfully' });
    });
  });
};

const login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'All fields required' });

  User.findByEmail(email, async (err, results) => {
    if (err) return res.status(500).json({ message: err });
    if (results.length === 0) return res.status(400).json({ message: 'User not found' });

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid password' });

    res.status(200).json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email } });
  });
};

module.exports = { signup, login };
