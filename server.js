require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.set('trust proxy', 1);
// Photos arrive as base64 JSON, so allow a larger body on the photo upload route only.
app.use('/api/photos', express.json({ limit: '40mb' }));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  next();
});

// ---- Static files ----
// Uploaded photos live outside /public so redeploying the site never wipes them.
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), { maxAge: '7d', index: false }));
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

// ---- API ----
app.use('/api', require('./routes/photos'));
app.use('/api/payment', require('./routes/payment'));

app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'public', 'dashboard.html')));

app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'Not found' }));
app.use((req, res) => res.status(404).sendFile(path.join(__dirname, 'public', 'index.html')));

app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ success: false, message: 'Upload too large. Try fewer photos at a time.' });
  }
  res.status(500).json({ success: false, message: 'Server error' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log('=========================================');
    console.log('  CBM Sierra Leone');
    console.log(`  Website:   http://localhost:${PORT}`);
    console.log(`  Dashboard: http://localhost:${PORT}/dashboard`);
    console.log('=========================================');
  });
}

module.exports = app;
