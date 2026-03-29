import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Database Initialization
const initDB = async () => {
  try {
    // Create leads table if it doesn't exist
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS leads (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        email VARCHAR(255) NOT NULL,
        location VARCHAR(255),
        budget VARCHAR(100),
        business_type ENUM('construction', 'interior', 'software', 'marketing') NOT NULL,
        extra_data JSON,
        status ENUM('New', 'Contacted', 'Converted', 'Rejected') DEFAULT 'New',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Database synchronized successfully');
  } catch (err) {
    console.error('❌ Database initialization failed:', err.message);
  }
};

initDB();

// Routes
app.get('/', (req, res) => {
  res.send('Marmuf API is running...');
});

// Create Lead
app.post('/api/leads', async (req, res) => {
  const { name, phone, email, location, budget, business_type, extra_data } = req.body;
  try {
    const [result] = await pool.execute(
      'INSERT INTO leads (name, phone, email, location, budget, business_type, extra_data) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, phone, email, location, budget, business_type, JSON.stringify(extra_data || {})]
    );
    res.status(201).json({ message: 'Lead saved successfully', id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to save lead' });
  }
});

// Bulk Import Leads
app.post('/api/leads/import', async (req, res) => {
  const leads = req.body; // Expecting an array of lead objects
  if (!Array.isArray(leads)) {
    return res.status(400).json({ error: 'Invalid data format. Expected an array of leads.' });
  }

  try {
    const values = leads.map(l => [
      l.name,
      l.phone,
      l.email,
      l.location || '',
      l.budget || '',
      (l.business_type || 'software').toLowerCase(),
      JSON.stringify(l.extra_data || {}),
      l.status || 'New',
      l.created_at || new Date()
    ]);

    await pool.query(
      'INSERT INTO leads (name, phone, email, location, budget, business_type, extra_data, status, created_at) VALUES ?',
      [values]
    );

    res.status(201).json({ message: `${leads.length} leads imported successfully` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to import leads' });
  }
});

// Get All Leads
app.get('/api/leads', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM leads ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
});

// Get Single Lead
app.get('/api/leads/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.execute('SELECT * FROM leads WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Lead not found' });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch lead' });
  }
});

// Update Lead Status
app.put('/api/leads/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    await pool.execute('UPDATE leads SET status = ? WHERE id = ?', [status, id]);
    res.json({ message: 'Status updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update lead status' });
  }
});

// Delete Lead
app.delete('/api/leads/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.execute('DELETE FROM leads WHERE id = ?', [id]);
    res.json({ message: 'Lead deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete lead' });
  }
});

// Admin Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPass = process.env.ADMIN_PASS;

  if (email === adminEmail && password === adminPass) {
    res.json({ success: true, user: { email: adminEmail, role: 'admin' } });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
