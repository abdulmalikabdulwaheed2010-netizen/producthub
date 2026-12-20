# ProductHub - Product Catalog Management System

ProductHub is a full-stack product catalog management application built with React, Node.js, Express.js, and MongoDB.

It provides a secure RESTful API for managing products, searching product records, handling pagination, and generating product statistics.

## Features

- User registration and login
- JWT authentication and protected API endpoints
- Create new products
- View all products
- View individual products
- Update existing products
- Delete products
- Search products by name
- Filter products by category
- Pagination
- MongoDB aggregation for product statistics
- Input validation
- Stock entry and restocking dates

## Technologies Used

### Frontend
- React
- Vite
- React Router
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
product-catalog-api/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Start the backend

```bash
npm run dev
```

### 5. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open:

http://localhost:5173

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |

### Products

All product endpoints require a valid JWT token.

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get one product |
| POST | /api/products | Create product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |
| GET | /api/products/stats | Get product statistics |

### Search

```text
/api/products/?search=phone
/api/products/?category=Electronics
```

### Pagination

```text
/api/products/?page=1&limit=10
```

## Security

- JWT-based authentication
- Password hashing with bcryptjs
- Protected product routes
- Request validation
- Environment variables for sensitive configuration

## Author

ProductHub - Product Catalog Management Project.