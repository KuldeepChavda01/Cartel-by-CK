# CK Cartel - Premium E-Commerce Portal

A high-performance, responsive e-commerce dashboard built with **ReactJS**. This project integrates the DummyJSON API for user authentication, product management, and profile visualization, featuring custom-built shimmer skeletons and a round spinner for a seamless user experience.

## 🚀 Features

- **Secure Authentication**: JWT-based login using DummyJSON Auth API.
- **Protected Routes**: Restricts access to Dashboard, Profile, and Product details for unauthenticated users.
- **Dynamic Dashboard**: Displays a paginated list of premium products.
- **Smart Loading States**:
  - **Skeleton Shimmer**: Used on the Dashboard to maintain layout stability during data fetch.
  - **Circular Spinner**: Used for Profile and Product details for a clean, focused feel.
- **Personalized Profile**: Users can view their detailed account information and company data.
- **Responsive Design**: Fully optimized for mobile and desktop views.

---

## 🛠️ Tech Stack

- **Frontend**: ReactJS (Vite)
- **Routing**: React Router DOM
- **State Management**: React Context API (AuthContext)
- **API Client**: Axios
- **Styling**: Pure CSS3

---

## 📁 Project Structure

```text
CLIENT/
├── public/
│   └── (Static assets, etc.)
├── src/
│   ├── api/
│   │   └── axios.js
│   ├── components/
│   │   ├── Loading.jsx
│   │   ├── Navbar.jsx
│   │   ├── Pagination.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   ├── authContext.js
│   │   └── authContext.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── ProductDetails.jsx
│   │   └── Profile.jsx
│   ├── styles/
│   │   ├── components.css
│   │   ├── dashboard.css
│   │   ├── login.css
│   │   ├── productDetail.css
│   │   ├── profile.css
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js

```

---

## ⚙️ Installation & Setup

1. **Clone the repository**:

```bash
git clone https://github.com/KuldeepChavda01/Cartel-by-CK

```

2. **Install dependencies**:

```bash
npm install

```

3. **Run the development server**:

```bash
npm run dev

```

---

## 🧪 Testing Credentials

To test the application, use valid DummyJSON credentials:

- **Username**: `emilys`
- **Password**: `emilyspass`

---

## 🌐 Deployment (Netlify)

This project is deployed on **Netlify**.

**Note on Redirects:** To handle React Router navigation on Netlify, a `_redirects` file is included in the `public` folder with the following content to prevent 404 errors on page refresh:

```text
/* /index.html   200

```

---

## 📄 License

This project is developed for educational purposes as part of a technical assessment.
