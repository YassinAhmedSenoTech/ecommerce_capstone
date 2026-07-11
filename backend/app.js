const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

const sampleCatalog = [
  { id: 101, name: 'Mechanical Gaming Keyboard', price: 59.99 },
  { id: 102, name: 'Ergonomic Wireless Mouse', price: 34.50 },
  { id: 103, name: 'UltraWide QuadHD Monitor', price: 299.99 }
];
app.get('/', (req, res) => {
  res.status(200).send('API Server is up and running.');
});
app.get('/api/products', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.status(200).json(sampleCatalog);
});
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint route not found' });
});

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server executing successfully on port ${PORT}`);
  });
}