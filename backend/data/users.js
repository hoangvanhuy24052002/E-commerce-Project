// data/users.js
// Demo accounts created by the seeder. Passwords are hashed by the User model before they are saved.
const users = [
  { name: 'Admin User', email: 'admin@example.com', password: 'admin123', isAdmin: true },
  { name: 'Demo Customer', email: 'customer@example.com', password: 'customer123', isAdmin: false },
];

module.exports = users;
