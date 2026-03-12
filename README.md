# 🏪 Store Inventory Management System

A full-stack MERN application for managing retail store inventory.

**Stack:** React.js · Node.js · Express.js · MongoDB (Mongoose) · Axios

---

## 📁 Folder Structure

```
inventory-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                  # MongoDB connection
│   │   ├── controllers/
│   │   │   └── productController.js   # All CRUD logic
│   │   ├── middleware/
│   │   │   └── errorHandler.js        # Global error handler
│   │   ├── models/
│   │   │   └── Product.js             # Mongoose schema
│   │   ├── routes/
│   │   │   └── productRoutes.js       # Express routes
│   │   └── index.js                   # Server entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Alert.jsx
    │   │   ├── ConfirmDialog.jsx
    │   │   ├── ProductForm.jsx
    │   │   └── Sidebar.jsx
    │   ├── pages/
    │   │   ├── AddProduct.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── ProductsList.jsx
    │   ├── services/
    │   │   └── productService.js      # Axios API calls
    │   ├── styles/
    │   │   └── App.css                # All styles
    │   ├── App.js
    │   └── index.js
    └── package.json
```

---

## ⚙️ MongoDB Setup (Atlas — Free)

1. Go to [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas) and sign up free.
2. Create a **new project** → Build a **free M0 cluster**.
3. Under **Security → Database Access**: Add a user with username + password (note them down).
4. Under **Security → Network Access**: Click **Add IP Address** → Allow Access from Anywhere (`0.0.0.0/0`).
5. Under **Deployment → Database**: Click **Connect** → **Compass / Drivers** → copy the connection string.
6. Replace `<username>` and `<password>` in the URI.

Connection string format:
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/inventorydb?retryWrites=true&w=majority
```

---

## 🚀 Run Locally — Step by Step

### Step 1 — Clone / Extract the project
```bash
cd inventory-system
```

### Step 2 — Setup Backend
```bash
cd backend
npm install

# Create .env from example
cp .env.example .env
# Open .env and paste your MONGO_URI
```

Edit `backend/.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/inventorydb
NODE_ENV=development
```

Start the backend:
```bash
npm run dev        # with auto-reload (nodemon)
# OR
npm start          # production mode
```

✅ You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
```

### Step 3 — Setup Frontend
Open a **new terminal window**:
```bash
cd frontend
npm install
npm start
```

✅ React app opens at **http://localhost:3000**

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`    | `/products`              | Get all products |
| `POST`   | `/products`              | Add a new product |
| `GET`    | `/products/:id`          | Get product by ID |
| `PUT`    | `/products/:id`          | Update product |
| `DELETE` | `/products/:id`          | Delete product |
| `GET`    | `/products/search?name=` | Search by name |
| `GET`    | `/products/category?cat=`| Filter by category |

---

## 📋 Sample POST Body

```json
{
  "productName": "Samsung Galaxy S24",
  "productCode": "ELEC-001",
  "category": "Electronics",
  "supplierName": "Samsung India",
  "quantityInStock": 50,
  "reorderLevel": 10,
  "unitPrice": 74999,
  "manufactureDate": "2024-01-15",
  "productType": "Non-Perishable"
}
```

---

## 🌐 Deploy

**Backend (Render):**
1. Push `backend/` folder to GitHub
2. Create Web Service on render.com
3. Start command: `npm start`
4. Add env var: `MONGO_URI`

**Frontend (Vercel/Netlify):**
1. Push `frontend/` to GitHub
2. Deploy on vercel.com
3. Add env var: `REACT_APP_API_URL=https://your-backend.onrender.com`
