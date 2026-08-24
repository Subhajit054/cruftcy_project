# 🛍️ Cruftsy

### Artisan Marketplace · Flask · SQLite · Full-Stack Web Application

<p align="center">
  <strong>A premium digital marketplace concept designed to connect customers with handcrafted products and artisan stories.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Flask-Web%20Framework-000000?style=for-the-badge&logo=flask&logoColor=white" alt="Flask">
  <img src="https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/SQLAlchemy-ORM-D71F00?style=for-the-badge" alt="SQLAlchemy">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Three.js-3D-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js">
</p>

---

## 📌 Overview

**Cruftsy** is a full-stack Flask web application built around an artisan-commerce concept.

The project combines a visually rich frontend with a Python backend and relational database to demonstrate:

- User registration and authentication
- Product discovery
- Product details
- Shopping interactions
- Checkout workflow
- Order persistence
- Customer profiles
- Artisan storytelling
- Animated and responsive UI

The application is designed as a portfolio-quality e-commerce prototype rather than a production payment platform.

---

## 🎯 Problem

Small artisans and rural makers can struggle to present handcrafted products through modern digital commerce experiences.

Cruftsy explores a marketplace model where the product itself is combined with:

- Artisan identity
- Product storytelling
- Premium visual presentation
- Customer accounts
- Order history
- Social-impact-oriented branding

---

## 💡 Application Flow

```text
                    ┌───────────────┐
                    │    Customer   │
                    └───────┬───────┘
                            │
                            ▼
                    ┌───────────────┐
                    │   Cruftsy UI  │
                    │ HTML/CSS/JS   │
                    └───────┬───────┘
                            │
                            ▼
                    ┌───────────────┐
                    │ Flask Backend │
                    └───────┬───────┘
                            │
                  ┌─────────┴─────────┐
                  ▼                   ▼
           ┌────────────┐      ┌────────────┐
           │   Users    │      │   Orders   │
           │  SQLite    │      │  SQLite    │
           └────────────┘      └────────────┘
```

---

## ✨ Features

### 🏠 Premium landing page

The homepage includes:

- Hero section
- Video/visual banner
- Featured products
- Category discovery
- Impact statistics
- Shopping-cart interface
- Animated visual background

### 🛒 Product browsing

Users can:

- Explore product categories
- View product information
- Open product details
- Add products to their collection/cart
- Browse artisan-oriented content

### 👤 Authentication

The Flask application supports:

- Registration
- Login
- Logout
- Session-based authentication
- Password hashing
- Protected profile access

Passwords are handled using Werkzeug password-hashing utilities rather than plain-text storage.

### 📦 Orders

The application persists orders through SQLAlchemy.

An order records:

- Order ID
- Item name
- Amount
- User relationship
- Order date

### 👤 Customer profile

The profile interface includes:

- Customer dashboard
- Order history
- Address/shipping UI
- Rewards/impact presentation

### 💳 Checkout interface

The project contains a payment-style checkout experience with:

- Cardholder details
- Card-number interface
- Expiry date
- CVV field
- Live card preview
- Order summary

> **Important:** this is a demonstration checkout flow. The supplied project does **not** implement a real payment gateway and should not be used to process real card information.

---

## 🧰 Technology Stack

| Technology | Role |
|---|---|
| **Python** | Backend development |
| **Flask** | Web framework |
| **Flask-SQLAlchemy** | Database ORM |
| **SQLite** | Local relational database |
| **Werkzeug** | Password hashing |
| **Jinja2** | Server-side HTML templating |
| **HTML5** | Page structure |
| **CSS3** | Styling and layout |
| **JavaScript** | Client-side interaction |
| **Three.js** | Animated 3D background |
| **Remix Icon** | UI icons |
| **Google Fonts** | Typography |

---

## 🗂️ Project Structure

```text
Cruftsy/
├── app.py
├── database.db
├── README.md
├── .vscode/
│   └── settings.json
│
├── templates/
│   ├── index.html
│   ├── products.html
│   ├── auth.html
│   ├── checkout.html
│   ├── profile.html
│   └── stories.html
│
└── static/
    ├── css/
    │   ├── main.css
    │   ├── components.css
    │   └── animations.css
    ├── js/
    │   ├── account.js
    │   ├── shop.js
    │   ├── slider.js
    │   └── three-bg.js
    └── assets/
        ├── banners/
        ├── categories/
        └── products/
```

---

## 🏗️ Backend Architecture

The Flask application acts as the central application layer.

```text
Browser
   │
   │ HTTP Request
   ▼
Flask
   │
   ├── Authentication
   │
   ├── Product / Page Routes
   │
   └── Order Routes
   │
   ▼
SQLAlchemy
   │
   ▼
SQLite
```

---

## 🗄️ Database Design

The current application defines two primary database models.

### User

```text
User
├── id
├── username
├── password
└── orders
```

### Order

```text
Order
├── id
├── item_name
├── amount
├── user_id
└── date_ordered
```

Relationship:

```text
User 1 ─────────────── * Order
```

A single customer can therefore have multiple orders.

---

## 🔐 Authentication Flow

### Registration

```text
Registration Form
       ↓
Flask POST Request
       ↓
Password Hashing
       ↓
User Record
       ↓
SQLite
```

### Login

```text
Username + Password
        ↓
Find User
        ↓
Verify Password Hash
        ↓
Create Session
        ↓
Authenticated Profile
```

---

## 🛍️ Checkout Flow

```text
Product
   ↓
Checkout
   ↓
Customer Information
   ↓
POST /complete_payment
   ↓
Authenticated User Check
   ↓
Create Order
   ↓
SQLite
   ↓
Profile / Order History
```

The current implementation records the order but does not communicate with a real payment provider.

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd Cruftsy
```

### 2. Create a virtual environment

**Windows**

```bash
python -m venv .venv
.venv\Scriptsctivate
```

**macOS / Linux**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install flask flask-sqlalchemy werkzeug
```

### 4. Start the application

```bash
python app.py
```

Open:

```text
http://127.0.0.1:5000
```

---

## 🔒 Production Security

The current project is appropriate as a learning/portfolio application, but additional hardening is required before production deployment.

### Secret key

Move the Flask secret key into an environment variable:

```python
import os

app.config["SECRET_KEY"] = os.environ["SECRET_KEY"]
```

### Database

SQLite is suitable for development. A production deployment should use a production database such as PostgreSQL.

### Payment security

Never collect or store real card numbers/CVV values using the current demo endpoint.

For real payments, integrate a PCI-compliant payment provider such as Stripe or Razorpay.

### Production server

Do not deploy Flask's development server or debug mode to production.

---

## 🚀 Future Roadmap

- [ ] Product database and admin dashboard
- [ ] Artisan accounts
- [ ] Inventory management
- [ ] Persistent shopping cart
- [ ] Product search and filtering
- [ ] Wishlist
- [ ] Reviews and ratings
- [ ] Real payment integration
- [ ] Shipping API integration
- [ ] Order tracking
- [ ] Email notifications
- [ ] PostgreSQL migration
- [ ] CSRF protection
- [ ] Automated testing
- [ ] Docker deployment
- [ ] CDN/image optimization

---

## 🎨 Design Direction

Cruftsy uses a premium editorial visual style built around:

- Dark surfaces
- Gold accent colors
- Large typography
- Product photography
- Glass-style UI elements
- Animated backgrounds
- Video hero sections
- Interactive product components

The design goal is to make handcrafted products feel like premium products rather than ordinary marketplace listings.

---

## 🌟 Portfolio Value

Cruftsy demonstrates practical full-stack development across:

**Frontend → Backend → Database → Authentication → Orders → UI/UX**

It shows that the project is more than a static website: it contains a Flask backend, persistent database models, authentication, sessions, and order handling.

---

## 📄 License

Add the license that matches your intended distribution before publishing the repository.
