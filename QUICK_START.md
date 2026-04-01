# Quick Start Guide - Affordable Medicine Alternative

This is a quick reference guide to get you up and running in 5 minutes.

---

## ⚡ 1-Minute Setup

```bash
# Install dependencies
npm install

# Install Axios (for backend connection)
npm install axios

# Create .env file
echo "VITE_API_BASE_URL=http://localhost:3000/api" > .env

# Run the app
npm run dev
```

Open http://localhost:5173 in your browser.

---

## 🔑 Demo Login

**User Account:**
- Email: `user@demo.com`
- Password: `password`

**Admin Account:**
- Email: `admin@demo.com`
- Password: `admin`

---

## 📍 Main Routes

| Route | Description |
|-------|-------------|
| `/` | Splash screen (auto-redirects to login) |
| `/login` | Login page |
| `/register` | Registration page |
| `/dashboard` | Main dashboard (protected) |
| `/search` | Search medicines (protected) |
| `/medicine/:id` | Medicine details (protected) |
| `/pharmacies` | Find pharmacies (protected) |
| `/reminders` | Medication reminders (protected) |
| `/admin` | Admin panel (protected, admin only) |

---

## 📂 Key Files to Know

### Application Core
- **`/src/main.tsx`** - Entry point
- **`/src/app/App.tsx`** - Main app with routing
- **`/src/contexts/AuthContext.tsx`** - Authentication

### Pages (in `/src/pages/`)
- `Dashboard.tsx` - Main dashboard with charts
- `MedicineSearch.tsx` - Search page
- `MedicineDetail.tsx` - Medicine details
- `Reminders.tsx` - **NEW!** Medication reminders
- `AdminPanel.tsx` - Admin dashboard

### Configuration
- **`.env`** - Environment variables
- **`package.json`** - Dependencies
- **`vite.config.ts`** - Vite configuration

---

## 🔌 Backend Integration - 3 Steps

### Step 1: Create Service Files

Create `/src/services/api.ts`:

```typescript
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

class ApiService {
  private client = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
  });

  constructor() {
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });
  }

  async get<T>(url: string, config?: any) {
    const response = await this.client.get<T>(url, config);
    return response.data;
  }

  async post<T>(url: string, data?: any, config?: any) {
    const response = await this.client.post<T>(url, data, config);
    return response.data;
  }

  async put<T>(url: string, data?: any, config?: any) {
    const response = await this.client.put<T>(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: any) {
    const response = await this.client.delete<T>(url, config);
    return response.data;
  }
}

export const apiService = new ApiService();
```

Create `/src/services/auth.service.ts`:

```typescript
import { apiService } from './api';

export const authService = {
  async login(email: string, password: string) {
    return apiService.post('/auth/login', { email, password });
  },

  async register(email: string, password: string, name: string, phone: string) {
    return apiService.post('/auth/register', { email, password, name, phone });
  },

  async logout() {
    return apiService.post('/auth/logout');
  },
};
```

### Step 2: Update AuthContext

Replace mock login in `/src/contexts/AuthContext.tsx`:

```typescript
import { authService } from '../services/auth.service';

const login = async (email: string, password: string): Promise<boolean> => {
  try {
    const response = await authService.login(email, password);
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

### Step 3: Update Components

Replace mock data with API calls:

```typescript
// Before
import { medicines } from '../data/mockData';

// After
import { medicineService } from '../services/medicine.service';

const [medicines, setMedicines] = useState([]);

useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await medicineService.searchMedicines({});
      setMedicines(response.data.items);
    } catch (error) {
      console.error(error);
    }
  };
  fetchData();
}, []);
```

---

## 🗄️ Database Schema Quick Reference

```sql
-- Users
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(20) DEFAULT 'user'
);

-- Medicines
CREATE TABLE medicines (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(255) NOT NULL,
    generic_name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100),
    in_stock BOOLEAN DEFAULT true
);

-- Pharmacies
CREATE TABLE pharmacies (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    is_open BOOLEAN DEFAULT true
);

-- Medication Reminders
CREATE TABLE medication_reminders (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    medicine_name VARCHAR(255) NOT NULL,
    dosage VARCHAR(100) NOT NULL,
    frequency VARCHAR(50) NOT NULL,
    times JSONB NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    active BOOLEAN DEFAULT true
);
```

---

## 🔧 Essential API Endpoints

### Authentication
```
POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
```

### Medicines
```
GET /api/medicines?search=&category=&page=1&limit=10
GET /api/medicines/:id
GET /api/medicines/:id/alternatives
GET /api/medicines/:id/prices
```

### Pharmacies
```
GET /api/pharmacies?latitude=&longitude=&radius=5
GET /api/pharmacies/:id
```

### Reminders
```
GET /api/reminders
POST /api/reminders
PUT /api/reminders/:id
DELETE /api/reminders/:id
```

---

## 📦 Dependencies

### Core
- React 18.3.1
- React Router 7.13.0
- TypeScript 5.0
- Vite 6.3.5

### Styling
- Tailwind CSS 4.1.12
- Shadcn UI components
- Lucide React (icons)

### Data & Charts
- Recharts 2.15.2
- Motion 12.23.24 (animations)

### HTTP (for backend)
- Axios ^1.6.7

---

## 🎨 Color Scheme

```css
--primary: #1E88E5;      /* Medical Blue */
--secondary: #00A86B;    /* Emerald Green */
--accent: #FF9800;       /* Soft Orange */
```

---

## 📱 Responsive Breakpoints

```
Mobile:  < 640px
Tablet:  640px - 1024px
Desktop: > 1024px
```

---

## 🏗️ Build Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check (if configured)
```

---

## 🚀 Deploy Quick Commands

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Docker
```bash
docker build -t affordable-medicine .
docker run -p 80:80 affordable-medicine
```

---

## 🔍 Troubleshooting

### Port already in use
```bash
# Find process using port 5173
lsof -i :5173
# Kill process
kill -9 <PID>
```

### Module not found
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### API calls failing
1. Check `.env` has correct API URL
2. Verify backend is running
3. Check browser console for CORS errors
4. Verify token in localStorage

---

## 📚 Full Documentation

For detailed information, see:

1. **README.md** - Complete overview
2. **BACKEND_INTEGRATION_GUIDE.md** - Backend setup
3. **API_SERVICE_IMPLEMENTATION.md** - API layer
4. **COMPLETE_SETUP_GUIDE.md** - Setup & deployment
5. **COMPLETE_SOURCE_CODE.md** - Code reference

---

## ✅ Quick Checklist

**To Run Frontend:**
- [x] `npm install`
- [x] `npm install axios`
- [x] Create `.env` file
- [x] `npm run dev`

**To Connect Backend:**
- [ ] Create service files
- [ ] Update AuthContext
- [ ] Replace mock data with API calls
- [ ] Test authentication flow
- [ ] Test all features

**To Deploy:**
- [ ] Build: `npm run build`
- [ ] Test: `npm run preview`
- [ ] Deploy to hosting platform
- [ ] Configure environment variables

---

## 🎯 Next Steps

1. ✅ **You have complete working frontend**
2. 📖 **Read BACKEND_INTEGRATION_GUIDE.md**
3. 🗄️ **Create database using provided schema**
4. 🔌 **Build backend API with specified endpoints**
5. 🔗 **Connect frontend using service layer**
6. 🧪 **Test thoroughly**
7. 🚀 **Deploy!**

---

## 💡 Pro Tips

1. **Use the demo credentials** to test before connecting backend
2. **All mock data is in `/src/data/mockData.ts`** - easy to find and replace
3. **Charts automatically update** when data changes
4. **Reminders persist in localStorage** - works without backend
5. **Admin features** only accessible with admin role
6. **All UI components** are in `/src/app/components/ui/`
7. **Blue theme** is consistent across all pages

---

## 🎉 You're Ready!

Your frontend is complete and production-ready. Just connect it to your backend and you're good to go!

**Questions?** Check the full documentation files.

**Happy Coding! 🚀**
