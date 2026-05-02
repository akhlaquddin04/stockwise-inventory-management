# 📦 StockWise – Inventory Management System

A full-stack Inventory Management System built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js).

## 🚀 Features

- **Dashboard** with real-time stats, charts (bar + pie via Recharts), and stock alerts
- **Full CRUD** – Create, Read, Update, Delete products
- **Search & Filter** – by name, SKU, supplier, category
- **Stock Management** – add / subtract / set stock operations
- **Pagination** – server-side pagination for large inventories
- **Low Stock Alerts** – automatic threshold-based alerting
- **Virtual Fields** – `stockStatus` and `totalValue` computed on the backend
- **Responsive UI** – works on desktop and mobile

## 🛠️ Tech Stack

| Layer     | Technology                           |
|-----------|--------------------------------------|
| Frontend  | React.js 18, React Router DOM v6     |
| Backend   | Node.js, Express.js                  |
| Database  | MongoDB with Mongoose ODM            |
| Charts    | Recharts                             |
| Toast     | react-hot-toast                      |
| HTTP      | Axios                                |

## 📂 Project Structure

```
inventory-management/
├── backend/
│   ├── config/db.js          # MongoDB connection
│   ├── controllers/
│   │   └── productController.js  # CRUD + stock update logic
│   ├── middleware/
│   │   └── errorHandler.js   # Global error handling
│   ├── models/
│   │   └── Product.js        # Mongoose schema with virtuals
│   ├── routes/
│   │   └── products.js       # REST API routes
│   ├── .env.example
│   └── server.js             # Express app entry point
│
└── frontend/
    ├── public/index.html
    └── src/
        ├── components/
        │   ├── Sidebar.jsx       # Navigation sidebar
        │   ├── StatsCard.jsx     # Dashboard stat tiles
        │   └── ProductForm.jsx   # Reusable add/edit form
        ├── pages/
        │   ├── Dashboard.jsx     # Analytics + alerts
        │   ├── Products.jsx      # Product list with search
        │   ├── AddProduct.jsx    # Create product
        │   ├── EditProduct.jsx   # Update product
        │   └── ProductDetail.jsx # Detail + stock ops
        ├── services/api.js       # Axios API client
        └── App.js                # Router setup
```

## ⚡ Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/inventory-management.git
cd inventory-management
```

### 2. Setup Backend
```bash
cd backend
npm install

# Create .env from example
cp .env.example .env
# Edit .env and set your MONGO_URI

npm run dev     # Starts on http://localhost:5000
```

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm start       # Starts on http://localhost:3000
```

## 🔌 API Reference

| Method | Endpoint                       | Description              |
|--------|-------------------------------|--------------------------|
| GET    | `/api/products`                | Get all products (paginated, filterable) |
| GET    | `/api/products/:id`            | Get single product       |
| POST   | `/api/products`                | Create product           |
| PUT    | `/api/products/:id`            | Update product           |
| DELETE | `/api/products/:id`            | Delete product           |
| PATCH  | `/api/products/:id/stock`      | Update stock quantity     |
| GET    | `/api/health`                  | API health check         |

### Query Params (GET /api/products)
| Param      | Example           | Description              |
|------------|-------------------|--------------------------|
| `search`   | `laptop`          | Search name/SKU/supplier |
| `category` | `Electronics`     | Filter by category       |
| `page`     | `2`               | Pagination page          |
| `limit`    | `10`              | Results per page         |
| `sort`     | `-createdAt`      | Sort field               |

## 📸 Pages

- **`/dashboard`** – Stats overview, charts, stock alerts
- **`/products`** – Product list with search, filter, pagination
- **`/products/add`** – Add new product
- **`/products/:id`** – Product detail + stock operations
- **`/products/:id/edit`** – Edit product

## 👤 Author

Built for resume demonstration of MERN stack skills.

---
*MongoDB · Express.js · React.js · Node.js*
