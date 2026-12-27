# 🏋️ FitZone – Gym Website

A modern, responsive gym website built to help fitness businesses establish a strong online presence and manage customer enquiries.

## 🌟 Features

- Modern and responsive UI
- Membership plans and pricing
- Fitness programs and trainer profiles
- Class schedule section
- Customer enquiry form
- Backend API integration
- MongoDB database for storing enquiries
- Admin dashboard for managing enquiries
- Search and filter enquiries
- Secure admin authentication

## 🛠️ Tech Stack

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js

## 📁 Project Structure

```text
FitZone/
├── frontend/
│   ├── assets/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── admin.html
│   └── admin.js
│
├── backend/
│   ├── models/
│   ├── server.js
│   ├── createAdmin.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation

1. Clone the repository:

```bash
git clone https://github.com/akshatsengar15/Gym-Website-Project.git
```

2. Open the project folder:

```bash
cd Gym-Website-Project
```

3. Install backend dependencies:

```bash
cd backend
npm install
```

4. Create a `.env` file inside the backend folder and configure your environment variables.

5. Start the backend:

```bash
node server.js
```

## 🔐 Security

- Environment variables are stored in `.env`.
- Passwords are hashed using bcrypt.
- Admin authentication uses JWT.

## 👨‍💻 Developer

**Akshat Sengar**

GitHub: [@akshatsengar15](https://github.com/akshatsengar15)

---

*Built as a web development portfolio project.*