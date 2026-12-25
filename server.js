const express = require('express');
const path = require('node:path');

const logger = require('./middleware/logger');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');
const weatherRoutes = require('./routes/weatherRoutes');

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', weatherRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});