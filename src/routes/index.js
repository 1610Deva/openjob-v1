import express from 'express';
import response from '../utils/response.js';

const router = express.Router();

router.get('/health', (req, res) => {
  return response(
    res,
    200,
    'OpenJob RESTful API V1 is running!',
  );
});

export default router;