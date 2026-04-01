# Affordable Medicine Alternative - Backend Integration Guide

## Overview
This document provides a complete guide for integrating the frontend with your backend API and database.

---

## Table of Contents
1. [System Architecture](#system-architecture)
2. [Database Schema](#database-schema)
3. [API Endpoints](#api-endpoints)
4. [Frontend Structure](#frontend-structure)
5. [Integration Steps](#integration-steps)
6. [Environment Configuration](#environment-configuration)
7. [Authentication Flow](#authentication-flow)
8. [Code Examples](#code-examples)

---

## System Architecture

### Technology Stack
**Frontend:**
- React 18.3.1 with TypeScript
- React Router 7.13.0 for navigation
- Tailwind CSS 4.1.12 for styling
- Recharts 2.15.2 for data visualization
- Motion (Framer Motion) 12.23.24 for animations
- Shadcn/UI components

**Backend (Recommended):**
- Node.js with Express.js / NestJS
- PostgreSQL / MySQL / MongoDB
- JWT for authentication
- RESTful API or GraphQL

---

## Database Schema

### 1. Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(20) DEFAULT 'user', -- 'user' or 'admin'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Medicines Table
```sql
CREATE TABLE medicines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(255) NOT NULL,
    generic_name VARCHAR(255) NOT NULL,
    salt_composition JSONB, -- Array of salts
    price DECIMAL(10, 2) NOT NULL,
    is_prescription_required BOOLEAN DEFAULT false,
    category VARCHAR(100),
    dosage VARCHAR(100),
    packaging VARCHAR(100),
    manufacturer VARCHAR(255),
    rating DECIMAL(2, 1) DEFAULT 0,
    reviews_count INTEGER DEFAULT 0,
    in_stock BOOLEAN DEFAULT true,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_medicines_generic ON medicines(generic_name);
CREATE INDEX idx_medicines_category ON medicines(category);
CREATE INDEX idx_medicines_brand ON medicines(brand);
```

### 3. Pharmacies Table
```sql
CREATE TABLE pharmacies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(20),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    is_open BOOLEAN DEFAULT true,
    opening_hours VARCHAR(100),
    ratings DECIMAL(2, 1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pharmacies_location ON pharmacies(latitude, longitude);
```

### 4. Medicine Prices Table
```sql
CREATE TABLE medicine_prices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    medicine_id UUID REFERENCES medicines(id) ON DELETE CASCADE,
    pharmacy_id UUID REFERENCES pharmacies(id) ON DELETE CASCADE,
    price DECIMAL(10, 2) NOT NULL,
    discount DECIMAL(5, 2) DEFAULT 0,
    final_price DECIMAL(10, 2) NOT NULL,
    in_stock BOOLEAN DEFAULT true,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(medicine_id, pharmacy_id)
);

CREATE INDEX idx_medicine_prices_medicine ON medicine_prices(medicine_id);
CREATE INDEX idx_medicine_prices_pharmacy ON medicine_prices(pharmacy_id);
```

### 5. Alternatives Table
```sql
CREATE TABLE alternatives (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    original_medicine_id UUID REFERENCES medicines(id) ON DELETE CASCADE,
    alternative_medicine_id UUID REFERENCES medicines(id) ON DELETE CASCADE,
    savings_percent DECIMAL(5, 2),
    savings_amount DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_alternatives_original ON alternatives(original_medicine_id);
```

### 6. Reviews Table
```sql
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    medicine_id UUID REFERENCES medicines(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reviews_medicine ON reviews(medicine_id);
CREATE INDEX idx_reviews_user ON reviews(user_id);
```

### 7. Medication Reminders Table
```sql
CREATE TABLE medication_reminders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    medicine_name VARCHAR(255) NOT NULL,
    dosage VARCHAR(100) NOT NULL,
    frequency VARCHAR(50) NOT NULL, -- 'once', 'twice', 'thrice', 'four-times'
    times JSONB NOT NULL, -- Array of time strings ['09:00', '21:00']
    start_date DATE NOT NULL,
    end_date DATE,
    instructions TEXT,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reminders_user ON medication_reminders(user_id);
CREATE INDEX idx_reminders_active ON medication_reminders(active);
```

---

## API Endpoints

### Authentication Endpoints

#### POST /api/auth/register
Register a new user
```json
Request:
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "John Doe",
  "phone": "+91-98765-43210"
}

Response:
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "phone": "+91-98765-43210",
      "role": "user"
    },
    "token": "jwt_token_here"
  }
}
```

#### POST /api/auth/login
Login user
```json
Request:
{
  "email": "user@example.com",
  "password": "securepassword"
}

Response:
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "phone": "+91-98765-43210",
      "role": "user"
    },
    "token": "jwt_token_here"
  }
}
```

#### POST /api/auth/logout
Logout user (invalidate token)

#### POST /api/auth/forgot-password
Send password reset email
```json
Request:
{
  "email": "user@example.com"
}

Response:
{
  "success": true,
  "message": "Password reset email sent"
}
```

### Medicine Endpoints

#### GET /api/medicines
Get all medicines with pagination and filters
```
Query Parameters:
- page: number (default: 1)
- limit: number (default: 10)
- search: string (search by name, brand, generic)
- category: string
- prescription: boolean
- minPrice: number
- maxPrice: number
- inStock: boolean

Response:
{
  "success": true,
  "data": {
    "medicines": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100,
      "pages": 10
    }
  }
}
```

#### GET /api/medicines/:id
Get medicine details by ID
```json
Response:
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Paracetamol 500mg",
    "brand": "Crocin",
    "genericName": "Paracetamol",
    "saltComposition": ["Paracetamol 500mg"],
    "price": 45.50,
    "isPrescriptionRequired": false,
    "category": "Pain Relief",
    "dosage": "500mg",
    "packaging": "15 tablets",
    "manufacturer": "GlaxoSmithKline",
    "rating": 4.5,
    "reviews": 1245,
    "inStock": true,
    "description": "Effective pain relief..."
  }
}
```

#### GET /api/medicines/:id/alternatives
Get alternative medicines
```json
Response:
{
  "success": true,
  "data": {
    "alternatives": [
      {
        "medicine": {...},
        "savingsPercent": 38,
        "savingsAmount": 17.50
      }
    ]
  }
}
```

#### GET /api/medicines/:id/prices
Get prices across pharmacies
```json
Response:
{
  "success": true,
  "data": {
    "prices": [
      {
        "pharmacy": {...},
        "price": 45.50,
        "discount": 10,
        "finalPrice": 40.95,
        "inStock": true
      }
    ]
  }
}
```

#### GET /api/medicines/:id/reviews
Get medicine reviews
```json
Response:
{
  "success": true,
  "data": {
    "reviews": [
      {
        "id": "uuid",
        "userName": "John Doe",
        "rating": 5,
        "comment": "Very effective...",
        "date": "2026-03-25"
      }
    ]
  }
}
```

#### POST /api/medicines (Admin only)
Create new medicine

#### PUT /api/medicines/:id (Admin only)
Update medicine

#### DELETE /api/medicines/:id (Admin only)
Delete medicine

### Pharmacy Endpoints

#### GET /api/pharmacies
Get all pharmacies
```
Query Parameters:
- latitude: number (user location)
- longitude: number (user location)
- radius: number (search radius in km)
- isOpen: boolean

Response:
{
  "success": true,
  "data": {
    "pharmacies": [
      {
        "id": "uuid",
        "name": "HealthPlus Pharmacy",
        "address": "123 Main Street",
        "distance": 0.8,
        "phone": "+91-98765-43210",
        "latitude": 28.6139,
        "longitude": 77.2090,
        "isOpen": true,
        "openingHours": "8:00 AM - 10:00 PM",
        "ratings": 4.5
      }
    ]
  }
}
```

#### GET /api/pharmacies/:id
Get pharmacy details

#### POST /api/pharmacies (Admin only)
Create new pharmacy

#### PUT /api/pharmacies/:id (Admin only)
Update pharmacy

#### DELETE /api/pharmacies/:id (Admin only)
Delete pharmacy

### Reminder Endpoints

#### GET /api/reminders
Get user's reminders
```json
Response:
{
  "success": true,
  "data": {
    "reminders": [
      {
        "id": "uuid",
        "medicineName": "Paracetamol",
        "dosage": "500mg",
        "frequency": "twice",
        "times": ["09:00", "21:00"],
        "startDate": "2026-03-25",
        "endDate": "2026-04-25",
        "instructions": "Take with food",
        "active": true,
        "createdAt": "2026-03-25T10:00:00Z"
      }
    ]
  }
}
```

#### POST /api/reminders
Create reminder
```json
Request:
{
  "medicineName": "Paracetamol",
  "dosage": "500mg",
  "frequency": "twice",
  "times": ["09:00", "21:00"],
  "startDate": "2026-03-25",
  "endDate": "2026-04-25",
  "instructions": "Take with food"
}

Response:
{
  "success": true,
  "data": {
    "reminder": {...}
  }
}
```

#### PUT /api/reminders/:id
Update reminder

#### DELETE /api/reminders/:id
Delete reminder

#### PATCH /api/reminders/:id/toggle
Toggle reminder active status

---

## Frontend Structure

```
src/
├── app/
│   ├── App.tsx                     # Main app component with routing
│   └── components/
│       ├── figma/
│       │   └── ImageWithFallback.tsx
│       └── ui/                     # Shadcn UI components
│           ├── button.tsx
│           ├── card.tsx
│           ├── input.tsx
│           ├── dialog.tsx
│           ├── select.tsx
│           └── ... (other UI components)
├── contexts/
│   └── AuthContext.tsx             # Authentication context
├── data/
│   └── mockData.ts                 # Mock data (replace with API calls)
├── pages/
│   ├── AdminPanel.tsx              # Admin dashboard
│   ├── Dashboard.tsx               # User dashboard
│   ├── ForgotPassword.tsx          # Password reset
│   ├── Login.tsx                   # Login page
│   ├── MedicineDetail.tsx          # Medicine details
│   ├── MedicineSearch.tsx          # Search medicines
│   ├── PharmacyFinder.tsx          # Find pharmacies
│   ├── Register.tsx                # Registration page
│   ├── Reminders.tsx               # Medication reminders
│   └── SplashScreen.tsx            # App splash screen
├── styles/
│   ├── fonts.css                   # Font imports
│   ├── index.css                   # Global styles
│   ├── tailwind.css                # Tailwind imports
│   └── theme.css                   # Theme tokens
├── main.tsx                        # App entry point
└── vite-env.d.ts                   # TypeScript definitions
```

---

## Integration Steps

### Step 1: Create API Service Layer

Create `/src/services/api.ts`:

```typescript
import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle auth errors
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Generic methods
  async get<T>(url: string, config?: AxiosRequestConfig) {
    const response = await this.client.get<T>(url, config);
    return response.data;
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig) {
    const response = await this.client.post<T>(url, data, config);
    return response.data;
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig) {
    const response = await this.client.put<T>(url, data, config);
    return response.data;
  }

  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig) {
    const response = await this.client.patch<T>(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig) {
    const response = await this.client.delete<T>(url, config);
    return response.data;
  }
}

export const apiService = new ApiService();
```

### Step 2: Create Specific Service Files

Create `/src/services/auth.service.ts`:

```typescript
import { apiService } from './api';

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  phone: string;
}

interface AuthResponse {
  success: boolean;
  data: {
    user: {
      id: string;
      email: string;
      name: string;
      phone: string;
      role: 'user' | 'admin';
    };
    token: string;
  };
}

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    return apiService.post('/auth/login', data);
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    return apiService.post('/auth/register', data);
  },

  async logout(): Promise<void> {
    return apiService.post('/auth/logout');
  },

  async forgotPassword(email: string): Promise<void> {
    return apiService.post('/auth/forgot-password', { email });
  },
};
```

Create `/src/services/medicine.service.ts`:

```typescript
import { apiService } from './api';
import { Medicine, Alternative, Review } from '../data/mockData';

interface MedicineSearchParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  prescription?: boolean;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}

export const medicineService = {
  async searchMedicines(params: MedicineSearchParams) {
    return apiService.get('/medicines', { params });
  },

  async getMedicine(id: string) {
    return apiService.get<{ success: boolean; data: Medicine }>(`/medicines/${id}`);
  },

  async getAlternatives(id: string) {
    return apiService.get<{ success: boolean; data: { alternatives: Alternative[] } }>(
      `/medicines/${id}/alternatives`
    );
  },

  async getPrices(id: string) {
    return apiService.get(`/medicines/${id}/prices`);
  },

  async getReviews(id: string) {
    return apiService.get<{ success: boolean; data: { reviews: Review[] } }>(
      `/medicines/${id}/reviews`
    );
  },

  async createMedicine(data: Partial<Medicine>) {
    return apiService.post('/medicines', data);
  },

  async updateMedicine(id: string, data: Partial<Medicine>) {
    return apiService.put(`/medicines/${id}`, data);
  },

  async deleteMedicine(id: string) {
    return apiService.delete(`/medicines/${id}`);
  },
};
```

Create `/src/services/pharmacy.service.ts`:

```typescript
import { apiService } from './api';

interface PharmacySearchParams {
  latitude?: number;
  longitude?: number;
  radius?: number;
  isOpen?: boolean;
}

export const pharmacyService = {
  async getPharmacies(params: PharmacySearchParams) {
    return apiService.get('/pharmacies', { params });
  },

  async getPharmacy(id: string) {
    return apiService.get(`/pharmacies/${id}`);
  },

  async createPharmacy(data: any) {
    return apiService.post('/pharmacies', data);
  },

  async updatePharmacy(id: string, data: any) {
    return apiService.put(`/pharmacies/${id}`, data);
  },

  async deletePharmacy(id: string) {
    return apiService.delete(`/pharmacies/${id}`);
  },
};
```

Create `/src/services/reminder.service.ts`:

```typescript
import { apiService } from './api';
import { MedicationReminder } from '../pages/Reminders';

export const reminderService = {
  async getReminders() {
    return apiService.get<{ success: boolean; data: { reminders: MedicationReminder[] } }>(
      '/reminders'
    );
  },

  async createReminder(data: Omit<MedicationReminder, 'id' | 'createdAt'>) {
    return apiService.post<{ success: boolean; data: { reminder: MedicationReminder } }>(
      '/reminders',
      data
    );
  },

  async updateReminder(id: string, data: Partial<MedicationReminder>) {
    return apiService.put<{ success: boolean; data: { reminder: MedicationReminder } }>(
      `/reminders/${id}`,
      data
    );
  },

  async deleteReminder(id: string) {
    return apiService.delete(`/reminders/${id}`);
  },

  async toggleReminder(id: string) {
    return apiService.patch(`/reminders/${id}/toggle`);
  },
};
```

### Step 3: Update AuthContext

Replace `/src/contexts/AuthContext.tsx`:

```typescript
import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/auth.service';

interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string, phone: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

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

  const register = async (
    email: string,
    password: string,
    name: string,
    phone: string
  ): Promise<boolean> => {
    try {
      const response = await authService.register({ email, password, name, phone });
      
      if (response.success) {
        setUser(response.data.user);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', response.data.token);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  const logout = () => {
    authService.logout().catch(console.error);
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAdmin: user?.role === 'admin',
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
```

### Step 4: Update Components to Use API

Example for `MedicineSearch.tsx`:

```typescript
// Replace mock data imports
import { medicineService } from '../services/medicine.service';

// Inside component
const [medicines, setMedicines] = useState<Medicine[]>([]);
const [loading, setLoading] = useState(false);

useEffect(() => {
  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const response = await medicineService.searchMedicines({
        search: searchQuery,
        category: selectedCategory,
        prescription: prescriptionFilter,
      });
      setMedicines(response.data.medicines);
    } catch (error) {
      console.error('Failed to fetch medicines:', error);
      toast.error('Failed to load medicines');
    } finally {
      setLoading(false);
    }
  };

  fetchMedicines();
}, [searchQuery, selectedCategory, prescriptionFilter]);
```

---

## Environment Configuration

Create `.env` file:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=Affordable Medicine Alternative
```

Create `.env.production`:

```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_APP_NAME=Affordable Medicine Alternative
```

---

## Authentication Flow

1. **User Registration:**
   - User fills registration form
   - Frontend validates input
   - POST request to `/api/auth/register`
   - Backend validates, hashes password, creates user
   - Returns user object and JWT token
   - Frontend stores token in localStorage
   - Redirect to dashboard

2. **User Login:**
   - User enters credentials
   - POST request to `/api/auth/login`
   - Backend verifies credentials
   - Returns user object and JWT token
   - Frontend stores token
   - Redirect to dashboard

3. **Protected Routes:**
   - Frontend checks if token exists
   - Add token to Authorization header
   - Backend middleware verifies JWT
   - Allow/deny access based on validity

4. **Token Refresh (Optional):**
   - Implement refresh token mechanism
   - Store refresh token in httpOnly cookie
   - Access token expires in 15 minutes
   - Refresh token expires in 7 days

---

## Security Considerations

1. **Password Hashing:**
   ```javascript
   // Backend: Use bcrypt
   const bcrypt = require('bcrypt');
   const hashedPassword = await bcrypt.hash(password, 10);
   ```

2. **JWT Secret:**
   ```javascript
   // Backend: Strong secret key
   const jwt = require('jsonwebtoken');
   const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
     expiresIn: '15m'
   });
   ```

3. **CORS Configuration:**
   ```javascript
   // Backend
   app.use(cors({
     origin: process.env.FRONTEND_URL,
     credentials: true
   }));
   ```

4. **Input Validation:**
   ```javascript
   // Backend: Use Joi or Yup
   const schema = Joi.object({
     email: Joi.string().email().required(),
     password: Joi.string().min(6).required()
   });
   ```

5. **Rate Limiting:**
   ```javascript
   // Backend: Use express-rate-limit
   const rateLimit = require('express-rate-limit');
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100
   });
   app.use('/api/', limiter);
   ```

---

## Deployment Checklist

### Frontend
- [ ] Build production bundle: `npm run build`
- [ ] Set production environment variables
- [ ] Deploy to Vercel/Netlify/AWS S3
- [ ] Configure custom domain
- [ ] Enable HTTPS
- [ ] Set up CDN

### Backend
- [ ] Set up production database
- [ ] Configure environment variables
- [ ] Enable database SSL
- [ ] Set up logging (Winston, Morgan)
- [ ] Configure error tracking (Sentry)
- [ ] Set up monitoring (New Relic, DataDog)
- [ ] Enable rate limiting
- [ ] Configure CORS properly
- [ ] Set up backup strategy
- [ ] Deploy to AWS/Heroku/DigitalOcean

---

## Testing

### Frontend Testing
```bash
# Install testing libraries
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest

# Run tests
npm run test
```

### Backend Testing
```bash
# Install testing libraries
npm install --save-dev jest supertest

# Run tests
npm run test
```

---

## Additional Features to Implement

1. **Email Notifications:**
   - Welcome emails
   - Password reset emails
   - Reminder notifications

2. **SMS Notifications:**
   - Medication reminders via SMS
   - Use Twilio or similar service

3. **Push Notifications:**
   - Browser push notifications
   - Use Firebase Cloud Messaging

4. **Payment Integration:**
   - Online pharmacy orders
   - Razorpay/Stripe integration

5. **Analytics:**
   - Google Analytics
   - Custom event tracking

6. **Search Optimization:**
   - Elasticsearch for better search
   - Autocomplete suggestions

---

## Support and Contact

For questions or issues, contact:
- Email: support@yourapp.com
- Documentation: https://docs.yourapp.com

---

## License

MIT License - See LICENSE file for details
