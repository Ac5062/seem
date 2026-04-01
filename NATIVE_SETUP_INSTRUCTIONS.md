# 🚀 NATIVE SETUP INSTRUCTIONS

## How to Download and Run This Project on Your Computer

This guide will help you export this project from Figma Make and run it natively on your local machine.

---

## 📦 METHOD 1: Download from Figma Make (Recommended)

### Step 1: Export from Figma Make
1. Look for an **"Export"** or **"Download"** button in the Figma Make interface
2. This will download a `.zip` file containing all project files
3. Extract the ZIP file to a folder on your computer

### Step 2: Install Prerequisites
Before running the project, ensure you have:

```bash
# Check if Node.js is installed (v18 or higher required)
node --version

# Check if npm is installed
npm --version
```

**If Node.js is not installed:**
- Download from: https://nodejs.org/
- Install the LTS (Long Term Support) version
- Restart your terminal after installation

### Step 3: Navigate to Project
```bash
# Open terminal/command prompt
# Navigate to your project folder
cd path/to/your/project-folder
```

### Step 4: Install Dependencies
```bash
# Install all required packages
npm install

# This will install:
# - React, React Router
# - Motion (Framer Motion)
# - Recharts (for graphs)
# - Lucide React (icons)
# - Shadcn UI components
# - Tailwind CSS
# - And all other dependencies
```

### Step 5: Run the Project
```bash
# Start the development server
npm run dev

# The app will open at: http://localhost:5173
```

### Step 6: Login
Use these demo credentials:
- **Email:** `user@demo.com`
- **Password:** `password`

OR

- **Email:** `admin@demo.com` (Admin account)
- **Password:** `admin`

---

## 📋 METHOD 2: Manual Copy (If Export Doesn't Work)

If there's no export button, you'll need to manually copy files. Here's the complete file structure:

### Required Files (Copy these manually):

```
affordable-medicine/
│
├── package.json ← COPY THIS FIRST
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── index.html
├── postcss.config.mjs
├── .env.example
│
├── src/
│   ├── main.tsx
│   │
│   ├── app/
│   │   ├── App.tsx
│   │   └── components/
│   │       ├── figma/
│   │       │   └── ImageWithFallback.tsx
│   │       └── ui/ (40+ files)
│   │           ├── button.tsx
│   │           ├── card.tsx
│   │           ├── input.tsx
│   │           ├── select.tsx
│   │           ├── dialog.tsx
│   │           ├── badge.tsx
│   │           ├── alert.tsx
│   │           └── ... (35+ more components)
│   │
│   ├── contexts/
│   │   └── AuthContext.tsx
│   │
│   ├── data/
│   │   └── mockData.ts
│   │
│   ├── pages/
│   │   ├── SplashScreen.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── ForgotPassword.tsx
│   │   ├── Dashboard.tsx
│   │   ├── MedicineSearch.tsx
│   │   ├── MedicineDetail.tsx
│   │   ├── PharmacyFinder.tsx
│   │   ├── Reminders.tsx
│   │   └── AdminPanel.tsx
│   │
│   └── styles/
│       ├── index.css
│       ├── tailwind.css
│       ├── theme.css
│       └── fonts.css
│
└── Documentation/
    ├── README.md
    ├── DOCUMENTATION_INDEX.md
    ├── PROJECT_SUMMARY.md
    ├── QUICK_START.md
    ├── BACKEND_INTEGRATION_GUIDE.md
    ├── API_SERVICE_IMPLEMENTATION.md
    ├── COMPLETE_SETUP_GUIDE.md
    └── COMPLETE_SOURCE_CODE.md
```

---

## 🔧 Create New Project Manually

If you need to start from scratch:

### Step 1: Create Project
```bash
# Create a new Vite + React + TypeScript project
npm create vite@latest affordable-medicine -- --template react-ts

# Navigate to project
cd affordable-medicine
```

### Step 2: Install Dependencies
```bash
# Install all required packages
npm install react-router motion recharts lucide-react sonner axios

# Install Radix UI components (for Shadcn UI)
npm install @radix-ui/react-dialog @radix-ui/react-select @radix-ui/react-label @radix-ui/react-slot @radix-ui/react-tabs @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-collapsible @radix-ui/react-dropdown-menu @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-switch @radix-ui/react-toast @radix-ui/react-toggle @radix-ui/react-tooltip

# Install Tailwind CSS
npm install -D tailwindcss@next @tailwindcss/vite postcss autoprefixer

# Install other utilities
npm install clsx tailwind-merge class-variance-authority date-fns
```

### Step 3: Copy Files
Then copy all the source files from this project into your new project structure.

---

## 📂 Essential Configuration Files

### package.json
```json
{
  "name": "affordable-medicine",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router": "^7.13.0",
    "motion": "^12.23.24",
    "recharts": "^2.15.2",
    "lucide-react": "^0.487.0",
    "sonner": "^2.0.3",
    "axios": "^1.6.7",
    "@radix-ui/react-accordion": "^1.1.2",
    "@radix-ui/react-alert-dialog": "^1.0.5",
    "@radix-ui/react-avatar": "^1.0.4",
    "@radix-ui/react-checkbox": "^1.0.4",
    "@radix-ui/react-collapsible": "^1.0.3",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-label": "^2.0.2",
    "@radix-ui/react-popover": "^1.0.7",
    "@radix-ui/react-progress": "^1.0.3",
    "@radix-ui/react-radio-group": "^1.1.3",
    "@radix-ui/react-scroll-area": "^1.0.5",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-separator": "^1.0.3",
    "@radix-ui/react-slider": "^1.1.2",
    "@radix-ui/react-slot": "^1.0.2",
    "@radix-ui/react-switch": "^1.0.3",
    "@radix-ui/react-tabs": "^1.0.4",
    "@radix-ui/react-toast": "^1.1.5",
    "@radix-ui/react-toggle": "^1.0.3",
    "@radix-ui/react-tooltip": "^1.0.7",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.1",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.4",
    "@tailwindcss/vite": "^4.1.12",
    "typescript": "^5.7.3",
    "vite": "^6.0.11"
  }
}
```

### vite.config.ts
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
```

### tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true
  },
  "include": ["src"]
}
```

---

## ✅ Verification Steps

After installation, verify everything works:

```bash
# 1. Check if dependencies installed correctly
npm list react react-dom react-router

# 2. Try to run the dev server
npm run dev

# 3. Open browser and check
# http://localhost:5173

# 4. Test the login
# Email: user@demo.com
# Password: password
```

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'react'"
```bash
npm install
```

### Error: Port 5173 already in use
```bash
# Kill the process using port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5173 | xargs kill -9

# Or change port in vite.config.ts
```

### Error: "Module not found"
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear cache and rebuild
npm run build -- --force
```

---

## 📱 Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npx tsc --noEmit

# Install new package
npm install package-name
```

---

## 🌐 Browser Support

This app works on:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Edge (latest)
- ✅ Safari (latest)

---

## 📞 Need Help?

If you encounter issues:

1. **Check Node.js version:** `node --version` (should be 18+)
2. **Clear cache:** `npm cache clean --force`
3. **Reinstall:** Delete `node_modules` and run `npm install`
4. **Check documentation:** See README.md for detailed info

---

## 🎉 You're Ready!

Once everything is running:
1. Open http://localhost:5173
2. Login with demo credentials
3. Explore all features
4. Start customizing!

**Next Steps:**
- Read `BACKEND_INTEGRATION_GUIDE.md` to connect a database
- See `API_SERVICE_IMPLEMENTATION.md` for backend code
- Check `COMPLETE_SETUP_GUIDE.md` for deployment

---

Good luck with your project! 🚀
