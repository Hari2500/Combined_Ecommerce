# 🛒 Ecommerce Website (Full Stack Project)

This project is a **full-stack Ecommerce application** developed with a separate **frontend** and **backend**, combined into a single repository for demonstration.  

It includes:
- **Frontend**: Built with React.js + Tailwind CSS (or your stack)
- **Backend**: Built with Spring Boot / Node.js + Express (adjust to your tech stack)
- **Database**: MySQL / MongoDB (mention what you used)

---

## 📂 Project Structure

Ecommerce_Website/
├── ecommerce_frontend/ # Frontend source code (React, HTML, CSS, JS)
└── ecommerce_backend/ # Backend source code (API, DB connection, Business logic)


---

## 🚀 Features

- User Authentication (Login / Signup)
- Product Listing with Categories
- Shopping Cart & Checkout
- Order Management
- Responsive Design (mobile & desktop)

---

## ⚙️ Tech Stack

**Frontend:**
- React.js / HTML / CSS / JavaScript
- Axios for API calls
- Tailwind CSS / Bootstrap (if used)

**Backend:**
- Spring Boot (Java) / Node.js + Express
- RESTful APIs
- JWT Authentication

**Database:**
- MySQL / MongoDB

---

## 🖥️ Running the Project

### 🔹 Backend
```bash
cd ecommerce_backend
# configure application.properties or .env with DB credentials
mvn spring-boot:run   # (if Spring Boot)
# or
npm install && npm start   # (if Node.js backend)

cd ecommerce_frontend
npm install
npm start

