# 📁 BD TicketPro - প্রজেক্ট স্ট্রাকচার গাইড

## রুট লেভেল ফাইলগুলি - বিস্তারিত ব্যাখ্যা

### 🎯 **যে ফাইলগুলি রুটে থাকবে (এবং কেন):**

#### **1. `package.json` (ROOT)** ⭐
```
কী: Monorepo এর মূল কনফিগারেশন
দায়িত্ব: দুটি প্রজেক্টের ডিপেন্ডেন্সি এবং স্ক্রিপ্ট ম্যানেজ করা
থাকবে: ✅ ROOT এ (মুছবেন না!)
```

**উদাহরণ:**
```json
{
  "scripts": {
    "install:all": "npm install --prefix backend && npm install --prefix frontend",
    "dev": "npm run dev --prefix backend & npm run dev --prefix frontend",
    "build": "npm run build --prefix backend && npm run build --prefix frontend"
  }
}
```

#### **2. `package-lock.json` (ROOT)** ⚙️
```
কী: npm এর লক ফাইল (রুট নির্ভরতার জন্য)
দায়িত্ব: সামঞ্জস্যপূর্ণ ভার্সন নিশ্চিত করা
থাকবে: ✅ ROOT এ (Git এ কমিট করুন)
ডিলিট করবেন: ❌ কখনও না!
```

#### **3. `.env.example` (ROOT)**
```
কী: পরিবেশ ভেরিয়েবলের টেমপ্লেট
দায়িত্ব: সব কনফিগারেশনের উদাহরণ দেওয়া
থাকবে: ✅ ROOT এ
ব্যবহার: আপনার .env ফাইল তৈরি করার জন্য রেফারেন্স
```

**রুটে কী থাকবে:**
```
# BD TicketPro - Main Configuration
NODE_ENV=development
BACKEND_PORT=3001

# Supabase (উভয়ের জন্য)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-key

# Frontend specific
VITE_API_URL=http://localhost:3001
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

#### **4. `.env` (ROOT - যা আপনি তৈরি করবেন)**
```
কী: আসল গোপন ডেটা
দায়িত্ব: আপনার সত্যিকারের credentials রাখা
থাকবে: ✅ ROOT এ (কিন্তু .gitignore এ থাকবে)
ডিলিট করবেন: ❌ কখনও না!
গুরুত্বপূর্ণ: 🔒 কখনও গিটে কমিট করবেন না!
```

---

#### **5. `tsconfig.json` (ROOT)**
```
কী: TypeScript কনফিগারেশন (সাধারণ)
থাকবে: ✅ ROOT এ
উদ্দেশ্য: Backend এবং Frontend উভয়ের জন্য বেস কনফিগ
```

#### **6. `.npmrc` (ROOT)**
```
কী: npm র‍্যাজিস্ট্রি কনফিগারেশন
থাকবে: ✅ ROOT এ
ব্যবহার: peer dependencies সমস্যা সমাধান
বিষয়বস্তু: legacy-peer-deps=true
```

#### **7. `.prettierrc` (ROOT)**
```
কী: কোড ফরম্যাটিং রুলস
থাকবে: ✅ ROOT এ
ব্যবহার: সব ডেভেলপারের জন্য একই কোড স্টাইল
```

#### **8. `.dockerignore` (ROOT)**
```
কী: Docker এ যা অন্তর্ভুক্ত করবেন না
থাকবে: ✅ ROOT এ (পরবর্তীতে ডকারাইজের জন্য)
দরকার: অপশনাল এখন, ভবিষ্যতের জন্য
```

#### **9. `components.json` (ROOT)**
```
কী: shadcn/ui কম্পোনেন্ট কনফিগারেশন
থাকবে: ✅ ROOT এ
ব্যবহার: Radix UI / Shadcn কম্পোনেন্ট সেটআপ
দরকার: Frontend এর জন্য, কিন্তু রুটে থাকাই ভালো
```

#### **10. `README.md` (ROOT)**
```
কী: প্রজেক্ট ডকুমেন্টেশন
থাকবে: ✅ ROOT এ
দায়িত্ব: প্রজেক্ট সম্পর্কে মূল তথ্য
```

#### **11. `SETUP.md` (ROOT)**
```
কী: সেটআপ গাইড
থাকবে: ✅ ROOT এ
দায়িত্ব: নতুন ডেভেলপারদের জন্য ধাপে ধাপে নির্দেশনা
```

---

## 🔧 **Backend ফোল্ডারের ভিতরে কী থাকবে:**

```
backend/
├── .env.example          ← Backend বিশেষ কনফিগ
├── .env                  ← সত্যিকারের credentials (আপনি তৈরি করবেন)
├── package.json          ← Backend dependencies
├── tsconfig.json         ← Backend TypeScript কনফিগ
├── vercel.json          ← Vercel ডিপ্লয়মেন্ট কনফিগ
└── server/
    ├── index.ts          ← Express সার্ভার
    ├── middleware/       ← মিডলওয়্যার (Auth, CORS, etc)
    ├── routes/           ← API routes
    ├── database/         ← Supabase migration ফাইল
    └── lib/              ← ইউটিলিটি ফাংশন
```

---

## 🎨 **Frontend ফোল্ডারের ভিতরে কী থাকবে:**

```
frontend/
├── .env.example          ← Frontend বিশেষ কনফিগ
├── .env                  ← আপনার API keys (আপনি তৈরি করবেন)
├── package.json          ← Frontend dependencies
├── tsconfig.json         ← Frontend TypeScript কনফিগ
├── vite.config.ts        ← Vite বিল্ড কনফিগ
├── tailwind.config.ts    ← TailwindCSS কনফিগ
├── postcss.config.js     ← PostCSS কনফিগ
├── vercel.json           ← Vercel ডিপ্লয়মেন্ট কনফিগ
├── index.html            ← মেইন HTML
├── public/               ← Static assets
│   ├── robots.txt
│   └── favicon.ico
└── src/ (বা client/)
    ├── main.tsx          ← React entry point
    ├── App.tsx           ← মেইন App কম্পোনেন্ট
    ├── components/       ← Reusable কম্পোনেন্ট
    ├── pages/            ← পেজ কম্পোনেন্ট
    ├── hooks/            ← Custom React hooks
    ├── services/         ← API services
    └── styles/           ← CSS/SCSS
```

---

## 📦 **কোথায় কী রাখবেন - সহজ নিয়ম:**

### **রুটে (প্রজেক্টের মূল ফোল্ডারে) রাখবেন:**
- ✅ `package.json` (মনোরেপো স্ক্রিপ্ট)
- ✅ `package-lock.json`
- ✅ `.gitignore`
- ✅ `.env` (Git এ না)
- ✅ `.env.example` (টেমপ্লেট)
- ✅ README.md
- ✅ SETUP.md
- ✅ `tsconfig.json` (বেস)
- ✅ `.prettierrc`
- ✅ `.npmrc`
- ✅ `docker-compose.yml` (ভবিষ্যতে)

### **Backend এ রাখবেন:**
- ✅ Backend এর নিজস্ব `package.json`
- ✅ Backend এর `tsconfig.json`
- ✅ `.env.example` (Backend কনফিগ)
- ✅ Express সার্ভার কোড
- ✅ Database migrations
- ✅ API routes

### **Frontend এ রাখবেন:**
- ✅ Frontend এর নিজস্ব `package.json`
- ✅ Frontend এর `tsconfig.json`
- ✅ Vite কনফিগ
- ✅ `.env.example` (Frontend কনফিগ)
- ✅ React কম্পোনেন্ট
- ✅ Pages
- ✅ Hooks
- ✅ Services

---

## 🚀 **আপনার কাজের লিস্ট:**

### **প্রথমবার সেটআপ:**

1. **রুটে `.env` তৈরি করুন:**
   ```bash
   cp .env.example .env
   # তারপর আপনার Supabase credentials পূরণ করুন
   ```

2. **Backend `.env` তৈরি করুন:**
   ```bash
   cd backend
   cp .env.example .env
   # Supabase keys এবং JWT secret পূরণ করুন
   ```

3. **Frontend `.env` তৈরি করুন:**
   ```bash
   cd frontend
   cp .env.example .env
   # Supabase keys এবং API URL পূরণ করুন
   ```

4. **ডিপেন্ডেন্সি ইনস্টল করুন:**
   ```bash
   # রুটে গিয়ে
   npm run install:all
   ```

5. **সার্ভার চালান:**
   ```bash
   # টার্মিনাল 1 - Backend
   npm run dev --prefix backend
   
   # টার্মিনাল 2 - Frontend
   npm run dev --prefix frontend
   ```

---

## ⚠️ **গুরুত্বপূর্ণ - কখনও করবেন না:**

❌ Backend ফোল্ডার আলাদা গিট রিপো করবেন না
❌ Frontend ফোল্ডার আলাদা গিট রিপো করবেন না
❌ `.env` ফাইল গিটে কমিট করবেন না
❌ `node_modules` ফোল্ডার গিটে পাঠাবেন না
❌ রুট `package.json` থেকে dependencies সরাবেন না

---

## ✅ **চেকলিস্ট - সবকিছু সঠিক আছে কিনা:**

- [ ] দুটি ফোল্ডার আছে: `backend/` এবং `frontend/`
- [ ] রুটে `package.json` আছে (monorepo scripts সহ)
- [ ] `backend/package.json` আছে
- [ ] `frontend/package.json` আছে
- [ ] `.env.example` রুটে আছে
- [ ] `backend/.env.example` আছে
- [ ] `frontend/.env.example` আছে
- [ ] README.md এবং SETUP.md আছে

**যদি সবকিছু চেক করা হয়, তাহলে আপনার প্রজেক্ট সম্পূর্ণ প্রস্তুত!** 🎉
