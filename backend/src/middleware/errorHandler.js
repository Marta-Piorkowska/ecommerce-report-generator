const errorHandler = (err, res) => {
   console.error(err);
   res.status(err.status || 500).json({ error: err.message || 'Błąd serwera' });
};

module.exports = { errorHandler };
