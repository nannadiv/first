const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Test connection endpoint
app.get('/api/hello', (req, res) => {
    res.json({ message: 'Backend is running and connected!' });
});

// Form submission endpoint
app.post('/api/data', (req, res) => {
    const { name, email } = req.body;

    // Validation
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    // Log the received data
    console.log('Form data received:', { name, email });

    // TODO: Save data to database or perform other operations here

    // Send success response
    res.json({
        success: true,
        message: 'Form data received successfully',
        data: { name, email }
    });
});

// Root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Frontend available at http://localhost:' + PORT);
});
