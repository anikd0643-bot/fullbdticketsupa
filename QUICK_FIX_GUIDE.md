# 🔧 BD TicketPro - দ্রুত ফিক্স গাইড

এই গাইডটি অনুসরণ করে সব ৫টি সমস্যা ৩০ মিনিটে ফিক্স করুন।

---

## #1️⃣ Frontend src ফোল্ডার পুনর্গঠন

### আপনার current state কী?
```
frontend/
├── src/          ← ⚠️ এটি খালি!
├── package.json
├── vite.config.ts
└── ...
```

### আপনার কী করতে হবে?
আপনার **old client folder** থেকে সব কিছু `frontend/src/` এ নিয়ে আসুন।

### নিম্নলিখিত ফাইল এবং ফোল্ডার যুক্ত করুন:

```
frontend/src/
├── main.tsx                    ← Entry point
├── App.tsx                     ← Main app component
├── vite-env.d.ts             ← Vite type definitions
├── global.css                 ← Global styles
│
├── components/
│   ├── Layout.tsx
│   ├── ErrorBoundary.tsx
│   ├── BookingDialog.tsx
│   ├── NotificationCenter.tsx
│   ├── PaymentTracker.tsx
│   ├── OnlineStatusIndicator.tsx
│   ├── NetworkErrorBoundary.tsx
│   └── ui/                    ← All shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── form.tsx
│       ├── input.tsx
│       ├── ... (সব UI components)
│       └── toaster.tsx
│
├── pages/
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Bookings.tsx
│   ├── Tickets.tsx
│   ├── Countries.tsx
│   ├── Reports.tsx
│   ├── Settings.tsx
│   ├── UmrahManagement.tsx
│   ├── NotFound.tsx
│   └── Index.tsx
│
├── context/
│   └── AuthContext.tsx
│
├── hooks/
│   ├── use-mobile.tsx
│   └── use-toast.ts
│
├── services/
│   └── api.ts
│
├── lib/
│   ├── utils.ts
│   ├── validation.ts
│   ├── currency.ts
│   ├── responsive.ts
│   ├── performance.ts
│   └── pdf-export.ts
│
└── types/                      ← নতুন ফোল্ডার (যদি থাকে)
    └── index.ts
```

### যা মুছতে হবে:
```
frontend/
├── client/       ← DELETE এটি (কন্টেন্ট সরিয়ে নিয়েছেন)
└── ...
```

---

## #2️⃣ TypeScript কনফিগুরেশন ফিক্স

### ফিক্স #2.1: frontend/tsconfig.json

**খুলুন**: `frontend/tsconfig.json`

```json
// ❌ বর্তমান (ভুল)
{
  "include": ["client"]  // ← এটি ভুল!
}

// ✅ সঠিক
{
  "include": ["src"]     // ← এটি সঠিক!
}
```

**সম্পূর্ণ ফাইল হওয়া উচিত**:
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
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "forceConsistentCasingInFileNames": true,
    "strict": false,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noImplicitAny": false,
    "noFallthroughCasesInSwitch": false,
    "strictNullChecks": false,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]    // ← আপডেট করুন!
    }
  },
  "include": ["src"],        // ← "client" থেকে "src" এ পরিবর্তন করুন
  "exclude": ["node_modules", "dist"]
}
```

---

### ফিক্স #2.2: frontend/vite.config.ts

**খুলুন**: `frontend/vite.config.ts`

```typescript
// ❌ বর্তমান (ভুল)
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './client'),  // ← ভুল
    },
  },
  // ...
})

// ✅ সঠিক
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),     // ← সঠিক
    },
  },
  // ...
})
```

**সম্পূর্ণ ফাইল হওয়া উচিত**:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),     // ← এই লাইন সঠিক করুন
    },
  },
  server: {
    port: 5173,
    strictPort: false,
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:3001',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/api'),
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})
```

---

### ফিক্স #2.3: root/tsconfig.json

**খুলুন**: `root/tsconfig.json`

```json
// ❌ বর্তমান (পুরনো paths)
{
  "include": ["client/**/*","server/**/*","shared/**/*","vite.config.ts","vite.config.server.ts"],
  "exclude": ["node_modules","dist"]
}

// ✅ সঠিক (সরলীকৃত)
{
  "include": ["frontend/src/**/*","backend/server/**/*"],
  "exclude": ["node_modules","dist","frontend/dist","backend/dist"]
}
```

**সম্পূর্ণ ফাইল হওয়া উচিত**:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020"],
    "jsx": "react-jsx",
    "declaration": true,
    "outDir": "./dist",
    "rootDir": "./",
    "strict": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "moduleResolution": "node",
    "allowSyntheticDefaultImports": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./frontend/src/*"]
    }
  },
  "include": ["frontend/src/**/*","backend/server/**/*"],
  "exclude": ["node_modules","dist","frontend/dist","backend/dist"]
}
```

---

## #3️⃣ Backend Routes একীভূত করুন

### সমস্যা কী?

**খুলুন**: `backend/server/index.ts`

```typescript
// লাইন ৬-১০: Supabase routes (সঠিক)
import supabaseTicketsRouter from "./routes/supabase-tickets";
import supabaseBookingsRouter from "./routes/supabase-bookings";
import supabasePaymentsRouter from "./routes/supabase-payments";

// লাইন ৭০+: পুরনো routes (❌ imported নেই!)
app.use("/api/auth", authRouter);           // ❌ undefined
app.use("/api/tickets", ticketRoutes);      // ❌ undefined
app.use("/api/bookings", bookingRoutes);    // ❌ undefined
app.use("/api/payments", supabasePaymentsRouter);
```

### সমাধান:

**শুধু Supabase routes ব্যবহার করুন** (নতুন system):

```typescript
import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

// Routes (নতুন Supabase system)
import supabaseTicketsRouter from "./routes/supabase-tickets";
import supabaseBookingsRouter from "./routes/supabase-bookings";
import supabasePaymentsRouter from "./routes/supabase-payments";
import authRouter from "./routes/auth";
import settingsRouter from "./routes/settings";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "BD TicketPro Backend API",
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/tickets", supabaseTicketsRouter);
app.use("/api/bookings", supabaseBookingsRouter);
app.use("/api/payments", supabasePaymentsRouter);
app.use("/api/settings", settingsRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    path: req.path,
  });
});

// Error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("Error:", err);
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ BD TicketPro Backend API running on http://localhost:${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || "development"}`);
});

export default app;
```

---

## #4️⃣ Backend package.json পরিষ্কার করুন

**খুলুন**: `backend/package.json`

```json
// ❌ বর্তমান (লাইন ১৫)
{
  "dependencies": {
    "bd-ticketpro": "file:..",  // ← DELETE এই লাইন
    "cors": "^2.8.5",
    // ...
  }
}

// ✅ সঠিক
{
  "dependencies": {
    "cors": "^2.8.5",
    "@supabase/supabase-js": "^2.41.0",
    "bcryptjs": "^3.0.2",
    "express": "^4.18.2",
    "helmet": "^7.1.0",
    "jsonwebtoken": "^9.0.2",
    "uuid": "^11.1.0",
    "zod": "^3.23.8"
  }
}
```

---

## #5️⃣ Vercel-এর জন্য .env আপডেট করুন

### production URLs সেট করুন

**ধাপ 1**: Vercel Dashboard-এ Backend project তৈরি করুন এবং URL পান।
**ধাপ 2**: Vercel Dashboard-এ Frontend project তৈরি করুন এবং URL পান।

**তারপর .env আপডেট করুন**:

```env
# ✅ Vercel Production URLs
NODE_ENV=production
PORT=3001

# Backend এর Vercel URL (যেমন: https://your-backend.vercel.app)
CORS_ORIGIN=https://your-backend-name.vercel.app

# Frontend কে দিন (যেমন: https://your-frontend.vercel.app)
VITE_API_URL=https://your-backend-name.vercel.app

# Frontend এর Vercel URL ব্যবহার করুন
VITE_SUPABASE_URL=https://jqaznqcjptrpcefzvtjr.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## ✅ ভেরিফিকেশন চেকলিস্ট

### Local Development
- [ ] `npm run install:all` সফল
- [ ] `npm run dev` চালিয়ে দুটি সার্ভার চালু হয়
- [ ] Frontend কোনো error দেখায় না
- [ ] Backend `/api/ping` এ response দেয়
- [ ] Network requests কাজ করে

### Build Test
- [ ] `npm run build:backend` সফল
- [ ] `npm run build:frontend` সফল
- [ ] কোনো error না দেখা যায়

### Pre-Deploy
- [ ] `backend/.env` সব credentials সহ পূরণ
- [ ] `frontend/.env` Vercel URLs সহ
- [ ] `root/.env` updated (optional)
- [ ] সব .env files `.gitignore` এ আছে

---

## 🚀 সব ফিক্স শেষে

```bash
# সবকিছু install করুন
npm run install:all

# Local test করুন
npm run dev

# Build test করুন
npm run build:all

# সবকিছু OK হলে Vercel-এ push করুন
git add .
git commit -m "Fix: All project issues for Vercel deployment"
git push origin master
```

---

## 📞 দ্রুত সাহায্য

**Q: আমি এগুলি নিজে করতে পারি না?**
**A**: শুধু বলুন! আমি সব স্বয়ংক্রিয়ভাবে ফিক্স করে দিতে পারি।

**Q: কত সময় লাগবে সবকিছু ফিক্স করতে?**
**A**: ১ ঘণ্টা সর্বোচ্চ। ৩০ মিনিট minimum।

**Q: তারপর আমি Vercel-এ deploy করতে পারব?**
**A**: ✅ হ্যাঁ, সম্পূর্ণভাবে!

---

**প্রস্তুত?** বলুন এবং আমরা শুরু করি! 🚀
