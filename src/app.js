const express = require('express');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const bookRoutes = require('./routes/bookRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const loanRoutes = require('./routes/loanRoutes');

const app = express();

app.use(express.json());
app.use(logger);

app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API berjalan normal' });
});

app.use('/books', bookRoutes);
app.use('/categories', categoryRoutes);
app.use('/loans', loanRoutes);

app.use((req, res, next) => {
  const err = new Error('Endpoint tidak ditemukan');
  err.statusCode = 404;
  err.code = 'ROUTE_NOT_FOUND';
  next(err);
});

app.use(errorHandler);

module.exports = app;
