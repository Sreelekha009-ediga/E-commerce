# Employee Management System with Product & Category Management

A full-stack web application for managing employees, products, and categories with authentication and advanced features.

## 🚀 Features

### Employee Management
- ✅ CRUD operations for employees
- ✅ Authentication with JWT
- ✅ User registration and login
- ✅ Protected routes

### Product Management (NEW)
- ✅ Complete CRUD operations for products
- ✅ Advanced search and filtering
- ✅ Pagination support
- ✅ Price range filtering
- ✅ Category-based filtering
- ✅ Sorting by multiple fields
- ✅ SKU generation
- ✅ Stock management

### Category Management (NEW)
- ✅ Complete CRUD operations for categories
- ✅ Product-category associations
- ✅ Search functionality
- ✅ Category-based product listing

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database
- **Sequelize** ORM
- **JWT** authentication
- **bcrypt** for password hashing

### Frontend
- **React** with Vite
- **Material-UI** for components
- **React Router** for navigation
- **Axios** for API calls
- **React Hook Form** for form handling

## 📁 Project Structure

```
employee-api/
├── employee-backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── user.js
│   │   ├── employee.js
│   │   ├── category.js (NEW)
│   │   ├── product.js (NEW)
│   │   └── index.js (NEW)
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── employeeRoutes.js
│   │   ├── categoryRoutes.js (NEW)
│   │   └── productRoutes.js (NEW)
│   └── server.js
└── employee-frontend/
    ├── src/
    │   ├── components/
    │   │   ├── EmployeeTable.jsx
    │   │   ├── EmployeeModal.jsx
    │   │   ├── ProductTable.jsx (NEW)
    │   │   ├── ProductModal.jsx (NEW)
    │   │   ├── CategoryTable.jsx (NEW)
    │   │   └── CategoryModal.jsx (NEW)
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Products.jsx (NEW)
    │   │   └── Categories.jsx (NEW)
    │   └── api.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL database
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd employee-backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the backend directory:
   ```env
   DB_HOST=localhost
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=your_database_name
   JWT_SECRET=your_jwt_secret
   PORT=7000
   ```

4. **Start the server:**
   ```bash
   npm start
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd employee-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## 📋 API Endpoints

### Authentication
- `POST /auth/signup` - User registration
- `POST /auth/login` - User login

### Employees
- `GET /employees` - Get all employees
- `POST /employees` - Create employee
- `PUT /employees/:id` - Update employee
- `DELETE /employees/:id` - Delete employee

### Categories (NEW)
- `GET /categories` - Get all categories
- `POST /categories` - Create category
- `GET /categories/:id` - Get category by ID
- `PUT /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category
- `GET /categories/:id/products` - Get products by category

### Products (NEW)
- `GET /products` - Get products (with search, pagination, filtering)
- `POST /products` - Create product
- `GET /products/:id` - Get product by ID
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### Product Search Parameters
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search in name, description, SKU
- `categoryId` - Filter by category
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `sortBy` - Sort field (name, price, createdAt, stock)
- `sortOrder` - Sort order (ASC, DESC)

## 🎯 Usage Examples

### Product Search
```
GET /products?page=1&limit=10&search=laptop&categoryId=1&minPrice=100&maxPrice=1000&sortBy=price&sortOrder=ASC
```

### Get Products by Category
```
GET /categories/1/products
```

## 🔐 Authentication

All API endpoints (except auth) require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## 🎨 Frontend Features

### Dashboard
- Employee statistics
- Navigation to all modules
- Responsive design

### Products Management
- Advanced search and filtering
- Pagination
- Price range filtering
- Category selection
- SKU auto-generation
- Stock management
- Sort by multiple fields

### Categories Management
- Simple CRUD operations
- Search functionality
- Product count display

## 🗄️ Database Schema

### Users Table
- id (Primary Key)
- username
- email
- password (hashed)
- timestamps

### Employees Table
- id (Primary Key)
- name
- position
- salary
- timestamps

### Categories Table (NEW)
- id (Primary Key)
- name (unique)
- description
- timestamps

### Products Table (NEW)
- id (Primary Key)
- name
- description
- price (DECIMAL)
- stock (INTEGER)
- sku (unique)
- imageUrl
- categoryId (Foreign Key)
- timestamps

## 🔧 Development

### Backend Development
- The server runs on `http://localhost:7000`
- Database tables are automatically created on startup
- JWT tokens are used for authentication

### Frontend Development
- The app runs on `http://localhost:5173`
- Material-UI components for consistent design
- Responsive layout for all screen sizes

## 📝 Notes

- All new features maintain backward compatibility
- Existing employee functionality remains unchanged
- Database associations are properly configured
- Error handling is implemented throughout
- Form validation is comprehensive
- UI/UX follows Material Design principles

## 🎉 Successfully Implemented Requirements

✅ Create Product model with Sequelize  
✅ Implement CRUD APIs for Product  
✅ Add pagination and search on GET /products  
✅ Create Category model and associate with Product  
✅ Create API: GET /categories/:id/products  
✅ Frontend integration with complete UI  
✅ Advanced search and filtering capabilities  
✅ Responsive design and modern UI  
✅ Form validation and error handling  
✅ Navigation and routing integration  

The application now provides a complete solution for managing both employees and products/categories with a modern, user-friendly interface.
