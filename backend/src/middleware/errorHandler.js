export default function errorHandler(error, _req, res, _next) {
  console.error('Unhandled request error:', error);
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must be valid JSON.' });
  }
  return res.status(error.status || 500).json({
    error: error.status ? error.message : 'Internal server error',
  });
}
