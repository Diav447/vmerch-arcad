const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public')); // Biar folder public bisa dibaca
// Data dagangan (Nanti bisa dipindah ke Database kalau udah rame)
const katalogMerch = [
    { 
        nama: "Acrylic Standee - Summer Edition", 
        harga: "Rp 85.000", 
        deskripsi: "Standee akrilik 15cm dengan finishing glosy. Limited Edition buat CF 2026!",
        img: "https://via.placeholder.com/300x400" 
    },
    { 
        nama: "Artbook: Memories of Nebula", 
        harga: "Rp 150.000", 
        deskripsi: "Full color 40 halaman berisi sketsa eksklusif yang nggak pernah dipublish.",
        img: "https://via.placeholder.com/300x400" 
    }
];

app.get('/', (req, res) => {
    res.render('index', { products: katalogMerch });
});

// Halaman Form Admin
app.get('/admin', (req, res) => {
    res.render('admin');
});

// Proses Tambah Barang
app.post('/tambah', (req, res) => {
    const { nama, harga, stok, deskripsi, img } = req.body;
    const id = katalogMerch.length + 1;
    katalogMerch.push({ id, nama, harga, stok, deskripsi, img });
    res.redirect('/'); // Balik ke katalog buat liat hasilnya
});

module.exports = app;

app.listen(port, () => {
    console.log(`◣_◢ WEB CATALOG ON! Cek di: http://localhost:${port}`);
});
