const express = require('express');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

// Built-in JSON parser and custom request logger middleware
app.use(express.json());
app.use(logger);

// Modular routes
app.use('/api/profiles', profileRoutes);

// Temporary route to test 500 error handling (remove after screenshot)
app.get('/api/test-error', (req, res, next) => {
  next(new Error('Forced test error'));
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized error-handling middleware
app.use((err, req, res, next) => {
  // Handle malformed JSON body sent by the client
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: 'Invalid JSON format in request body',
    });
  }

  console.error('Server error:', err.message);
  res.status(err.statusCode || 500).json({
    success: false,
    error: 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});