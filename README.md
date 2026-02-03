# RESTful API with ExpressJS

RESTful API untuk manajemen produk dan kategori produk yang dibangun menggunakan ExpressJS, Sequelize ORM, dan MySQL database.

## 📋 Daftar Isi

- [Fitur](#fitur)
- [Teknologi](#teknologi)
- [Prasyarat](#prasyarat)
- [Instalasi](#instalasi)
- [Konfigurasi Database](#konfigurasi-database)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [API Endpoints](#api-endpoints)
- [Struktur Project](#struktur-project)
- [Testing dengan Postman](#testing-dengan-postman)

## ✨ Fitur

- CRUD operations untuk Products
- CRUD operations untuk Product Categories
- RESTful API architecture
- MySQL database dengan Sequelize ORM
- Validasi dan error handling
- Response format JSON

## 🛠 Teknologi

- **Node.js** - Runtime environment
- **Express.js** v5.2.1 - Web framework
- **Sequelize** v6.37.7 - ORM untuk MySQL
- **MySQL2** v3.16.2 - MySQL driver
- **MySQL** - Database

## 📦 Prasyarat

Pastikan Anda sudah menginstall:

- [Node.js](https://nodejs.org/) (v14 atau lebih tinggi)
- [MySQL](https://www.mysql.com/) (v5.7 atau lebih tinggi)
- [npm](https://www.npmjs.com/) atau [yarn](https://yarnpkg.com/)
- [Postman](https://www.postman.com/) (untuk testing API)

## 🚀 Instalasi

1. Clone repository ini:
```bash
git clone <repository-url>
cd node-restful
```

2. Install dependencies:
```bash
npm install
```

## 🗄 Konfigurasi Database

1. Buat database MySQL:
```sql
CREATE DATABASE node-restful;
```

2. Konfigurasi koneksi database di `config/Database.js`:
```javascript
const Database = new Sequelize('node-restful', 'root', '', {
    dialect: 'mysql',
    host: 'localhost'
});
```

Sesuaikan:
- Database name: `node-restful`
- Username: `root`
- Password: `''` (kosong atau sesuai password MySQL Anda)
- Host: `localhost`

3. Tabel akan dibuat otomatis saat aplikasi dijalankan pertama kali (auto-sync Sequelize).

## ▶️ Menjalankan Aplikasi

Jalankan server:
```bash
node server.js
```

Server akan berjalan di: `http://localhost:8085`

Output yang diharapkan:
```
Server berjalan di port 8085
Berhasil terhubung ke database node-restful!
Berhasil membuat table products!
Berhasil membuat table product_categories!
```

## 📡 API Endpoints

### Products API

Base URL: `http://localhost:8085/api/products`

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/products` | Mendapatkan semua produk |
| GET | `/api/products/:product_id` | Mendapatkan produk berdasarkan ID |
| POST | `/api/products` | Membuat produk baru |
| PATCH | `/api/products/:product_id` | Update produk berdasarkan ID |
| DELETE | `/api/products/:product_id` | Hapus produk berdasarkan ID |

#### Request Body untuk POST/PATCH Products:
```json
{
  "product_name": "Laptop ASUS",
  "product_stok": 10,
  "product_price": 7500000
}
```

### Product Categories API

Base URL: `http://localhost:8085/api/product-categories`

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/product-categories` | Mendapatkan semua kategori |
| GET | `/api/product-categories/:category_id` | Mendapatkan kategori berdasarkan ID |
| POST | `/api/product-categories` | Membuat kategori baru |
| PATCH | `/api/product-categories/:category_id` | Update kategori berdasarkan ID |
| DELETE | `/api/product-categories/:category_id` | Hapus kategori berdasarkan ID |

#### Request Body untuk POST/PATCH Categories:
```json
{
  "category_name": "Elektronik",
  "category_description": "Kategori untuk produk elektronik"
}
```

## 📂 Struktur Project

```
node-restful/
├── config/
│   └── Database.js          # Konfigurasi koneksi database
├── controllers/
│   ├── ProductController.js # Controller untuk Products
│   └── ProductCategoryController.js # Controller untuk Categories
├── models/
│   ├── ProductModel.js      # Model Products
│   └── ProductCategoryModel.js # Model Categories
├── routes/
│   ├── ProductRoute.js      # Routes untuk Products
│   └── ProductCategoryRoute.js # Routes untuk Categories
├── node_modules/            # Dependencies
├── package.json             # Project metadata dan dependencies
├── package-lock.json        # Lock file dependencies
├── server.js                # Entry point aplikasi
└── README.md                # Dokumentasi project
```

## 🧪 Testing dengan Postman

### 1. GET All Products (Empty)
- Method: `GET`
- URL: `http://localhost:8085/api/products`
- Expected Response: `204 No Content` (jika belum ada data)

### 2. POST Create Product
- Method: `POST`
- URL: `http://localhost:8085/api/products`
- Headers: `Content-Type: application/json`
- Body:
```json
{
  "product_name": "Laptop ASUS ROG",
  "product_stok": 5,
  "product_price": 15000000
}
```
- Expected Response: `201 Created`

### 3. GET All Products (With Data)
- Method: `GET`
- URL: `http://localhost:8085/api/products`
- Expected Response: `200 OK` dengan data products

### 4. GET Product by ID
- Method: `GET`
- URL: `http://localhost:8085/api/products/1`
- Expected Response: `200 OK` atau `404 Not Found`

### 5. PATCH Update Product
- Method: `PATCH`
- URL: `http://localhost:8085/api/products/1`
- Headers: `Content-Type: application/json`
- Body:
```json
{
  "product_name": "Laptop ASUS ROG Updated",
  "product_stok": 8,
  "product_price": 14500000
}
```
- Expected Response: `200 OK`

### 6. DELETE Product
- Method: `DELETE`
- URL: `http://localhost:8085/api/products/1`
- Expected Response: `200 OK`

### Testing Product Categories
Gunakan endpoint yang sama dengan mengganti `/products` menjadi `/product-categories` dan sesuaikan request body.

## 📝 Response Format

### Success Response (200/201)
```json
{
  "msg": "Berhasil membuat data product!",
  "data": {
    "product_id": 1,
    "product_name": "Laptop ASUS",
    "product_stok": 10,
    "product_price": 7500000,
    "createdAt": "2026-02-02T10:30:00.000Z",
    "updatedAt": "2026-02-02T10:30:00.000Z"
  }
}
```

### No Content Response (204)
```json
{}
```

### Error Response (404)
```json
{
  "msg": "Data tidak ditemukan!"
}
```

### Error Response (500)
```json
{
  "msg": "Kesalahan terjadi pada server!"
}
```

## 🔧 Troubleshooting

### Error: Access denied for user 'root'@'localhost'
- Pastikan password MySQL sudah benar di `config/Database.js`
- Coba login manual: `mysql -u root -p`

### Error: Unknown database 'node-restful'
- Buat database terlebih dahulu: `CREATE DATABASE node-restful;`

### Error: Port 8085 already in use
- Matikan aplikasi yang menggunakan port 8085
- Atau ubah port di `server.js`

### Error: Cannot find module
- Jalankan `npm install` untuk install dependencies

## 📄 License

ISC

## 👤 Author

Your Name

---

⭐ Jangan lupa berikan star jika project ini membantu Anda!
