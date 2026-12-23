export default function errorHandler(error, _req, res, _next) {
  console.error('Unhandled request error:', error);
  res.status(error.status || 500).json({
    error: error.status ? error.message : 'Internal server error',
  });
}
