# 🛍️ ShoppyGlobe Backend

A Node.js + Express.js backend for the **ShoppyGlobe e-commerce application**, with **MongoDB** for data storage and **JWT authentication** for secure access.  
It provides REST APIs for **user authentication**, **product management**, and **shopping cart operations**.  

---

## 🚀 Getting Started

### 1️⃣ Clone the repo
```bash
git clone https://github.com/your-username/shoppyglobe-backend.git
cd shoppyglobe-backend
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Setup environment
Create a `.env` file in the root directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 4️⃣ Seed the database
Before starting the server, fetch initial product data from **DummyJSON API**:
```bash
node SeedData.js
```
This will create a `products` collection in your MongoDB.

### 5️⃣ Run the server
```bash
npm run dev
```
Server will start on:
```
http://localhost:5000
```

---

## 📦 API Endpoints

### Base URL
```
http://localhost:5000/api
```

---

### 👤 Authentication

#### Register a new user
**POST** `/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```
✔️ Creates a new user.

---

#### Login user
**POST** `/auth/login`
```json
{
  "email": "john@example.com",
  "password": "123456"
}
```
✔️ Returns a JWT token.
```json
{
  "token": "your_jwt_token_here"
}
```

⚠️ Use this token for all **cart routes** (`Authorization: Bearer <token>`).

---

### 📦 Products

#### Get all products
**GET** `/products`  
✔️ Returns an array of products.

---

#### Get product by ID
**GET** `/products/:id`  
Example:
```
/products/64d2f2b33c45ab7e4f1a1234
```
✔️ Returns details of a product.

---

### 🛒 Cart (Protected – JWT required)

Add this header in all requests:
```
Authorization: Bearer <your_token_here>
```

#### Add to cart
**POST** `/cart`
```json
{
  "productId": "64d2f2b33c45ab7e4f1a1234",
  "quantity": 2
}
```
✔️ Adds product to logged-in user’s cart.

---

#### Update cart item
**PUT** `/cart/:id`
```json
{
  "quantity": 5
}
```
✔️ Updates the quantity of a product in cart.

---

#### Remove item from cart
**DELETE** `/cart/:id`  
✔️ Removes a product from the cart.

---

## 🧪 Testing

- Use **ThunderClient** or **Postman** to test APIs.
- Start with `POST /auth/register` → `POST /auth/login` → copy the token.
- Use token for **Cart routes**.
- Products should already be available after running `SeedData.js`.

---

## 📂 Project Structure

```
shoppyglobe-backend/
│── config/
│   └── db.js
│── controllers/
│   ├── authController.js
│   ├── cartController.js
│   └── productController.js
│── middleware/
│   └── authMiddleware.js
│── models/
│   ├── Cart.js
│   ├── Product.js
│   └── User.js
│── routes/
│   ├── authRoutes.js
│   ├── cartRoutes.js
│   └── productRoutes.js
│── SeedData.js
│── server.js
│── .env
│── package.json
│── .gitignore
```

---

## ✅ Features

- 🔐 JWT-based authentication  
- 📦 Product APIs  
- 🛒 Cart APIs (add, update, remove)  
- 🌐 MongoDB integration  
- ⚡ DummyJSON seeding for sample products  
- 🚀 Tested with ThunderClient  
