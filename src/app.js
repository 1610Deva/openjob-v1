import express from 'express';

import routes from './routes/index.js';
import notFoundHandler from './middlewares/not-found.js';
import errorHandler from './middlewares/error.js';

const app = express();

app.disable('x-powered-by');

// Body parser
app.use(express.json());

// Application routes
app.use(routes);

// Handle unknown endpoints
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

export default app;