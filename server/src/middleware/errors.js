export function notFound(req, res) {
  res.status(404).json({ error: 'Route not found' });
}

export function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError') {
    const error = Object.values(err.errors).map((e) => e.message).join(', ');
    return res.status(400).json({ error });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server' });
}
