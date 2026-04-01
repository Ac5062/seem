# Complete Frontend Setup Guide - Affordable Medicine Alternative

This guide provides everything you need to set up, run, and connect the frontend to your backend.

---

## Table of Contents
1. [Quick Start](#quick-start)
2. [Project Structure](#project-structure)
3. [Installation](#installation)
4. [Environment Setup](#environment-setup)
5. [Running the Application](#running-the-application)
6. [Backend Connection Steps](#backend-connection-steps)
7. [Building for Production](#building-for-production)
8. [Deployment](#deployment)

---

## Quick Start

```bash
# 1. Clone or download the project
# 2. Install dependencies
npm install

# 3. Install Axios for API calls (required for backend integration)
npm install axios

# 4. Create .env file
cp .env.example .env

# 5. Update API URL in .env
VITE_API_BASE_URL=http://localhost:3000/api

# 6. Run development server
npm run dev

# 7. Open browser
# Navigate to http://localhost:5173
```

---

## Project Structure

```
affordable-medicine-frontend/
├── public/                          # Static assets
├── src/
│   ├── app/
│   │   ├── App.tsx                 # Main app with routing
│   │   └── components/
│   │       ├── figma/              # Figma-specific components
│   │       └── ui/                 # Reusable UI components
│   ├── contexts/
│   │   └── AuthContext.tsx         # Authentication context
│   ├── data/
│   │   └── mockData.ts            # Mock data (replace with API)
│   ├── pages/                      # Page components
│   │   ├── AdminPanel.tsx
│   │   ├── Dashboard.tsx
│   │   ├── ForgotPassword.tsx
│   │   ├── Login.tsx
│   │   ├── MedicineDetail.tsx
│   │   ├── MedicineSearch.tsx
│   │   ├── PharmacyFinder.tsx
│   │   ├── Register.tsx
│   │   ├── Reminders.tsx
│   │   └── SplashScreen.tsx
│   ├── services/                   # API service layer (to be created)
│   │   ├── api.ts
│   │   ├── auth.service.ts
│   │   ├── medicine.service.ts
│   │   ├── pharmacy.service.ts
│   │   └── reminder.service.ts
│   ├── styles/                     # Styling files
│   │   ├── fonts.css
│   │   ├── index.css
│   │   ├── tailwind.css
│   │   └── theme.css
│   ├── types/                      # TypeScript type definitions (to be created)
│   │   ├── medicine.ts
│   │   ├── pharmacy.ts
│   │   └── user.ts
│   ├── utils/                      # Utility functions (to be created)
│   │   └── errorHandler.ts
│   ├── main.tsx                    # Application entry point
│   └── vite-env.d.ts              # TypeScript definitions
├── .env                            # Environment variables
├── .env.example                    # Environment variables template
├── index.html                      # HTML entry point
├── package.json                    # Dependencies and scripts
├── postcss.config.mjs             # PostCSS configuration
├── tailwind.config.js             # Tailwind CSS configuration (v4)
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                 # Vite configuration
├── BACKEND_INTEGRATION_GUIDE.md   # Backend integration documentation
├── API_SERVICE_IMPLEMENTATION.md  # API service implementation guide
└── README.md                       # Project documentation
```

---

## Installation

### Prerequisites

- Node.js 18+ or higher
- npm 9+ or pnpm 8+
- Git

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Install Axios (for API calls)

```bash
npm install axios
```

### Existing Dependencies (from package.json)

```json
{
  "dependencies": {
    "@emotion/react": "11.14.0",
    "@emotion/styled": "11.14.1",
    "@mui/icons-material": "7.3.5",
    "@mui/material": "7.3.5",
    "@popperjs/core": "2.11.8",
    "@radix-ui/react-*": "various", // All Radix UI components
    "class-variance-authority": "0.7.1",
    "clsx": "2.1.1",
    "cmdk": "1.1.1",
    "date-fns": "3.6.0",
    "embla-carousel-react": "8.6.0",
    "input-otp": "1.4.2",
    "lucide-react": "0.487.0",
    "motion": "12.23.24",
    "next-themes": "0.4.6",
    "react": "18.3.1",
    "react-day-picker": "8.10.1",
    "react-dnd": "16.0.1",
    "react-dnd-html5-backend": "16.0.1",
    "react-dom": "18.3.1",
    "react-hook-form": "7.55.0",
    "react-popper": "2.3.0",
    "react-resizable-panels": "2.1.7",
    "react-responsive-masonry": "2.7.1",
    "react-router": "7.13.0",
    "react-slick": "0.31.0",
    "recharts": "2.15.2",
    "sonner": "2.0.3",
    "tailwind-merge": "3.2.0",
    "tw-animate-css": "1.3.8",
    "vaul": "1.1.2"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.1.12",
    "@vitejs/plugin-react": "4.7.0",
    "tailwindcss": "4.1.12",
    "vite": "6.3.5"
  }
}
```

---

## Environment Setup

### Create `.env` file:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Application Configuration
VITE_APP_NAME=Affordable Medicine Alternative
VITE_APP_VERSION=1.0.0

# Features
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_NOTIFICATIONS=true

# External Services (optional)
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key
VITE_SENTRY_DSN=your_sentry_dsn
```

### Create `.env.production` file:

```env
# Production API Configuration
VITE_API_BASE_URL=https://api.yourdomain.com/api

# Application Configuration
VITE_APP_NAME=Affordable Medicine Alternative
VITE_APP_VERSION=1.0.0

# Features
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_NOTIFICATIONS=true

# External Services
VITE_GOOGLE_MAPS_API_KEY=your_production_google_maps_key
VITE_SENTRY_DSN=your_production_sentry_dsn
```

---

## Running the Application

### Development Mode

```bash
# Start development server
npm run dev

# Application will run on http://localhost:5173
```

### Build for Production

```bash
# Create production build
npm run build

# The build output will be in the /dist folder
```

### Preview Production Build

```bash
# Build first
npm run build

# Preview the production build
npm run preview
```

---

## Backend Connection Steps

### Step 1: Create Service Layer

Create the following files in `/src/services/`:

1. **`/src/services/api.ts`** - Base API service with interceptors
2. **`/src/services/auth.service.ts`** - Authentication API calls
3. **`/src/services/medicine.service.ts`** - Medicine-related API calls
4. **`/src/services/pharmacy.service.ts`** - Pharmacy-related API calls
5. **`/src/services/reminder.service.ts`** - Reminder API calls

See `API_SERVICE_IMPLEMENTATION.md` for complete code.

### Step 2: Update AuthContext

Replace the mock authentication in `/src/contexts/AuthContext.tsx` with actual API calls:

```typescript
import { authService } from '../services/auth.service';

// In login function:
const login = async (email: string, password: string): Promise<boolean> => {
  try {
    const response = await authService.login({ email, password });
    
    if (response.success) {
      setUser(response.data.user);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      localStorage.setItem('token', response.data.token);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Login error:', error);
    return false;
  }
};
```

### Step 3: Update Page Components

Replace mock data fetching with API calls:

**Example for Dashboard.tsx:**

```typescript
import { medicineService } from '../services/medicine.service';
import { useState, useEffect } from 'react';

// Inside component
const [medicines, setMedicines] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await medicineService.searchMedicines({ limit: 3 });
      setMedicines(response.data.items);
    } catch (error) {
      console.error('Failed to fetch medicines:', error);
    } finally {
      setLoading(false);
    }
  };
  
  fetchData();
}, []);
```

### Step 4: Replace Mock Data

1. Remove imports from `/src/data/mockData.ts`
2. Replace with API service calls
3. Handle loading and error states

### Step 5: Update Reminder Page

Replace localStorage with API calls in `/src/pages/Reminders.tsx`:

```typescript
import { reminderService } from '../services/reminder.service';

// Load reminders
useEffect(() => {
  const fetchReminders = async () => {
    try {
      const response = await reminderService.getReminders();
      setReminders(response.data);
    } catch (error) {
      console.error('Failed to fetch reminders:', error);
    }
  };
  
  fetchReminders();
}, []);

// Create reminder
const handleCreateReminder = async () => {
  try {
    const response = await reminderService.createReminder(reminderData);
    // Handle success
  } catch (error) {
    // Handle error
  }
};
```

### Step 6: Handle Authentication

Update API service to handle token expiration:

```typescript
// In /src/services/api.ts
this.client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

---

## Building for Production

### Step 1: Update Environment Variables

Ensure `.env.production` has the correct API URL:

```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
```

### Step 2: Build

```bash
npm run build
```

### Step 3: Test Production Build

```bash
npm run preview
```

### Step 4: Verify

- Check that all API calls work correctly
- Verify authentication flow
- Test all features
- Check responsive design
- Verify performance

---

## Deployment

### Option 1: Vercel (Recommended for React apps)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts to link project
```

**vercel.json configuration:**

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "env": {
    "VITE_API_BASE_URL": "https://api.yourdomain.com/api"
  }
}
```

### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod

# Follow prompts
```

**netlify.toml configuration:**

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  VITE_API_BASE_URL = "https://api.yourdomain.com/api"
```

### Option 3: AWS S3 + CloudFront

```bash
# Build the project
npm run build

# Upload to S3 bucket
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### Option 4: Docker

**Dockerfile:**

```dockerfile
# Build stage
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

**Build and run:**

```bash
# Build Docker image
docker build -t affordable-medicine-frontend .

# Run container
docker run -p 80:80 -e VITE_API_BASE_URL=https://api.yourdomain.com/api affordable-medicine-frontend
```

---

## Key Files Reference

### 1. Main Entry Point (`/src/main.tsx`)

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### 2. App Component (`/src/app/App.tsx`)

```typescript
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { Toaster } from './components/ui/sonner';
// ... import all pages

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/search" element={<ProtectedRoute><MedicineSearch /></ProtectedRoute>} />
          <Route path="/medicine/:id" element={<ProtectedRoute><MedicineDetail /></ProtectedRoute>} />
          <Route path="/pharmacies" element={<ProtectedRoute><PharmacyFinder /></ProtectedRoute>} />
          <Route path="/reminders" element={<ProtectedRoute><Reminders /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </BrowserRouter>
  );
}
```

### 3. Vite Configuration (`/vite.config.ts`)

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router'],
          'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-select'],
          'chart-vendor': ['recharts'],
        },
      },
    },
  },
});
```

---

## Demo Credentials

**User Account:**
- Email: `user@demo.com`
- Password: `password`

**Admin Account:**
- Email: `admin@demo.com`
- Password: `admin`

---

## Features Checklist

- [x] User Authentication (Login, Register, Forgot Password)
- [x] Dashboard with Analytics
- [x] Medicine Search with Filters
- [x] Medicine Detail Pages
- [x] Price Comparison Across Pharmacies
- [x] Alternative Medicine Suggestions
- [x] Pharmacy Finder with Maps
- [x] Medication Reminders
- [x] Admin Panel for Database Management
- [x] Blue Healthcare Theme
- [x] Data Visualizations (Charts)
- [x] Responsive Design
- [x] Dark Mode Support
- [ ] Backend API Integration (Pending)
- [ ] Real-time Notifications
- [ ] Payment Integration
- [ ] Email/SMS Notifications

---

## Troubleshooting

### Issue: Module not found errors

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Vite server not starting

**Solution:**
```bash
# Check if port 5173 is in use
lsof -i :5173
# Kill the process if needed
kill -9 <PID>
# Restart server
npm run dev
```

### Issue: API calls failing

**Solution:**
1. Check `.env` file exists and has correct API URL
2. Verify backend server is running
3. Check browser console for errors
4. Verify CORS is enabled on backend

### Issue: Authentication not working

**Solution:**
1. Check localStorage has token
2. Verify token format in Authorization header
3. Check token expiration on backend
4. Clear localStorage and login again

---

## Support

For issues or questions:
- GitHub Issues: [Create an issue]
- Email: support@yourapp.com
- Documentation: See additional `.md` files

---

## License

MIT License - See LICENSE file for details
