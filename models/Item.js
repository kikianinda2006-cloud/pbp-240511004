const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  nama: { type: String, required: [true, 'Nama wajib diisi'] },
  harga: { type: Number, required: true, min: [0, 'Harga tidak boleh negatif'] },
  kategori: { type: String, default: 'umum' }
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
```[cite: 2]

---

### 2. Buat file `routes/items.js`
(Di dalam folder `routes/`)

```javascript
const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// GET all
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json({ sukses: true, jumlah: items.length, data: items });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

// GET by id
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ sukses: false, pesan: 'Tidak ditemukan' });
    res.json({ sukses: true, data: item });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: 'ID tidak valid' });
  }
});

// POST
router.post('/', async (req, res) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json({ sukses: true, data: item });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

// PUT
router.put('/:id', async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!item) return res.status(404).json({ sukses: false, pesan: 'Tidak ditemukan' });
    res.json({ sukses: true, data: item });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ sukses: false, pesan: 'Tidak ditemukan' });
    res.json({ sukses: true, pesan: 'Berhasil dihapus' });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

module.exports = router;
```[cite: 2, 3]

---

### 3. Buat file `server.js`
(Di root folder `lpk-4b/`)

```javascript
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const itemsRouter = require('./routes/items');

const app = express();
app.use(express.json());

app.use('/api/items', itemsRouter);

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB terhubung');
    app.listen(PORT, () => console.log(`🚀 Server berjalan di http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ Gagal koneksi MongoDB', err.message);
    process.exit(1);
  });
```[cite: 3]

Silakan salin kode di atas ke file masing-masing, simpan (*Save*), lalu jalankan server Anda!