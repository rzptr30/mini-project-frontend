# Mini Project Frontend - Authentication System

React-based frontend for a secure user authentication system with role-based access control.

## 🎯 Project Overview

This is the frontend component of a full-stack authentication system built as part of the Relove internship technical assessment. It demonstrates modern React development practices, secure authentication flows, and clean UI/UX design.

## 🛠️ Tech Stack

- **React** v18 - UI Library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API communication
- **Context API** - Global state management
- **CSS3** - Custom styling with utility classes

## ✨ Features

### Authentication & Authorization
- ✅ User registration with real-time validation
- ✅ Secure login with JWT authentication
- ✅ Automatic token refresh on expiration
- ✅ Protected routes (login required)
- ✅ Role-based access control (User/Admin)
- ✅ Secure logout with token cleanup

### User Experience
- ✅ Password strength indicator (Weak/Fair/Good/Strong)
- ✅ Real-time form validation with error feedback
- ✅ Email format validation with regex
- ✅ Input sanitization (XSS prevention)
- ✅ Loading states and error handling
- ✅ Responsive navigation bar
- ✅ User profile display

### Admin Features
- ✅ Admin dashboard with user management
- ✅ User list with pagination (10 per page)
- ✅ Search users by email
- ✅ View user details (ID, email, role, created date)
- ✅ Admin-only route protection

## 📸 Screenshots

### Landing Page
![Home Page](./public/screenshots/01-home-page.png)

### User Registration with Validation
![Register Page](./public/screenshots/02-register-validation.png)
*Real-time validation with password strength indicator*

### User Login
![Login Page](./public/screenshots/03-login-page.png)

### User Profile
![Profile Page](./public/screenshots/04-profile-user.png)
*Protected route showing user information*

### Admin Dashboard
![Admin Dashboard](./public/screenshots/05-admin-dashboard.png)
*User management with search and pagination*

### Admin Features
![Admin Profile](./public/screenshots/06-admin-profile.png)
*Admin navbar with dashboard access*

### Search Functionality
![Search Results](./public/screenshots/07-search-results.png)
*Filter users by email*

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** v18.x or higher
- **npm** v9.x or higher
- **Backend API** running on `http://localhost:3000`

## 🚀 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/rzptr30/mini-project-frontend.git
cd mini-project-frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment (Optional)

Create a `.env` file in the root directory if you need custom configuration:
```env
PORT=3001
REACT_APP_API_URL=http://localhost:3000
```

### 4. Start the development server
```bash
npm start
```

The application will open at `http://localhost:3001`

### 5. Build for production
```bash
npm run build
```

## 📁 Project Structure
```
mini-project-frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx       # Navigation bar with auth state
│   │   ├── ProtectedRoute.jsx  # Route wrapper for authenticated users
│   │   └── AdminRoute.jsx   # Route wrapper for admin users
│   ├── pages/               # Page components
│   │   ├── HomePage.jsx     # Landing page
│   │   ├── LoginPage.jsx    # User login
│   │   ├── RegisterPage.jsx # User registration
│   │   ├── ProfilePage.jsx  # User profile (protected)
│   │   └── AdminPage.jsx    # Admin dashboard (admin only)
│   ├── services/            # API integration
│   │   ├── api.js           # Axios instance with interceptors
│   │   ├── authService.js   # Authentication API calls
│   │   └── userService.js   # User-related API calls
│   ├── context/             # React Context for state
│   │   └── AuthContext.jsx  # Global auth state management
│   ├── utils/               # Helper functions
│   │   └── validation.js    # Form validation logic
│   ├── App.js               # Main app component with routing
│   ├── App.css              # Global styles and utilities
│   ├── index.js             # App entry point
│   └── index.css            # Base CSS styles
├── .gitignore
├── package.json
└── README.md
```

## 🔐 Security Features

### Input Validation
- **Email validation:** RFC-compliant regex pattern
- **Password requirements:** Minimum 6 characters, no spaces, max 128 chars
- **Real-time validation:** Immediate feedback on blur/input

### Authentication Security
- **JWT tokens:** Stored in localStorage (consider httpOnly cookies for production)
- **Auto token refresh:** Seamless re-authentication on token expiry
- **Protected routes:** Unauthorized access redirects to login
- **Role-based access:** Admin routes blocked for regular users

### XSS Prevention
- **Input sanitization:** Removes dangerous characters (< >)
- **No innerHTML:** All content rendered through React (safe by default)

## 🎨 Design Decisions

### 1. State Management
**Choice:** React Context API

**Why:**
- Lightweight solution for small-to-medium apps
- No external dependencies (Redux would be overkill)
- Easy to understand and maintain

### 2. Styling Approach
**Choice:** Custom CSS utility classes

**Why:**
- Tailwind CSS had compatibility issues with Create React App
- Custom utilities provide similar benefits
- Full control over styling

### 3. Form Validation
**Choice:** Custom validation with real-time feedback

**Why:**
- Better UX with immediate error messages
- Password strength indicator for user guidance
- Comprehensive regex patterns for email validation

### 4. API Communication
**Choice:** Axios with interceptors

**Why:**
- Automatic token injection in request headers
- Centralized error handling
- Built-in request/response transformation

### 5. Routing Strategy
**Choice:** React Router v6 with route protection components

**Why:**
- Clean separation of public/protected/admin routes
- Reusable ProtectedRoute and AdminRoute wrappers
- Automatic redirect on unauthorized access

## 🧪 Testing Guide

### Manual Testing Checklist

#### Authentication Flow
- [ ] Register new user with valid email and password
- [ ] Register fails with invalid email format
- [ ] Register fails with password < 6 characters
- [ ] Register fails with duplicate email (409 error)
- [ ] Password strength indicator shows correct levels
- [ ] Confirm password validation works
- [ ] Login succeeds with correct credentials
- [ ] Login fails with incorrect password
- [ ] Login fails with non-existent email
- [ ] Logout clears tokens and redirects to login

#### Protected Routes
- [ ] Accessing `/profile` without login redirects to `/login`
- [ ] Accessing `/profile` after login shows user data
- [ ] Profile displays correct user information
- [ ] Navbar shows user email and logout button when logged in

#### Admin Features
- [ ] Regular user cannot access `/admin` (redirects to `/profile`)
- [ ] Admin user can access `/admin` successfully
- [ ] Admin dashboard shows all users in table
- [ ] Pagination works (Previous/Next buttons)
- [ ] Search by email returns correct filtered results
- [ ] Clear search button resets the search
- [ ] User count and page info display correctly

#### UI/UX
- [ ] All forms have proper labels and placeholders
- [ ] Error messages are clear and helpful
- [ ] Loading states show during API calls
- [ ] Button disables during form submission
- [ ] Required fields marked with asterisk (*)
- [ ] Success messages show after registration

### Test Accounts

**Admin Account:**
```
Email: admin@example.com
Password: admin123
```

**Regular User:**
```
Email: test@example.com
Password: password123
```

Create more test users via the registration page.

## 📡 API Integration

This frontend connects to the backend API with the following endpoints:

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |
| POST | `/auth/refresh` | Refresh access token | Yes (refresh token) |
| POST | `/auth/logout` | Logout user | Yes |
| GET | `/users/me` | Get current user profile | Yes |
| GET | `/users` | Get all users (admin) | Yes (admin) |

### Request/Response Examples

**Register:**
```json
// Request
POST /auth/register
{
  "email": "user@example.com",
  "password": "password123"
}

// Response (201)
{
  "message": "User registered successfully",
  "user": {
    "id": "...",
    "email": "user@example.com",
    "role": "user"
  }
}
```

**Login:**
```json
// Request
POST /auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

// Response (200)
{
  "access_token": "eyJhbG...",
  "refresh_token": "eyJhbG...",
  "user": {
    "id": "...",
    "email": "user@example.com",
    "role": "user"
  }
}
```

## 🚧 Known Issues & Limitations

- **No email verification:** Users can register without confirming email
- **No forgot password:** Password reset feature not implemented
- **No profile editing:** Users cannot update their information
- **localStorage for tokens:** Consider httpOnly cookies for better security in production
- **No unit tests:** Manual testing only (recommend Jest/React Testing Library for production)
- **Limited error scenarios:** Some edge cases may not be handled

## 🔄 Future Improvements

- [ ] Add email verification flow
- [ ] Implement forgot password functionality
- [ ] Add user profile editing
- [ ] Implement refresh token rotation
- [ ] Add unit and integration tests
- [ ] Migrate to httpOnly cookies for token storage
- [ ] Add loading skeletons instead of simple text
- [ ] Implement toast notifications
- [ ] Add dark mode toggle
- [ ] Mobile-first responsive design improvements

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Development server port | `3001` |
| `REACT_APP_API_URL` | Backend API base URL | `http://localhost:3000` |

## 🤝 Contributing

This project was created for the **Relove internship technical assessment**. Contributions are not currently accepted as this is an individual assessment project.

## 👨‍💻 Developer

**Muhammad Reza Putra Prasetyo**

- 📧 Email: muhammadrezaputraprasetyo@gmail.com
- 🔗 GitHub: [@rzptr30](https://github.com/rzptr30)
- 💼 LinkedIn: [Muhammad Reza Putra Prasetyo](https://www.linkedin.com/in/muhammad-reza-putra-prasetyo/)

## 📄 License

This project is created for educational and assessment purposes as part of the Relove internship application process.

---

**Built with ❤️ using React**

*Last Updated: February 7, 2026*