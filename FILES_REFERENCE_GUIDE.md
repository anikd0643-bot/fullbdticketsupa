# রুট লেভেল ফাইল এবং ফোল্ডারের দ্রুত রেফারেন্স

## 📊 রুট লেভেল ফাইল টেবিল

| ফাইল/ফোল্ডার | ধরন | উদ্দেশ্য | রাখবেন? | গিটে? | সম্পাদনা? |
|---|---|---|---|---|---|
| `backend/` | ফোল্ডার | ব্যাকএন্ড প্রজেক্ট | ✅ | ✅ | না |
| `frontend/` | ফোল্ডার | ফ্রন্টএন্ড প্রজেক্ট | ✅ | ✅ | না |
| `package.json` | ফাইল | Monorepo স্ক্রিপ্ট | ✅ | ✅ | ✅ রুট স্ক্রিপ্ট যোগ করতে পারেন |
| `package-lock.json` | ফাইল | npm লক ফাইল | ✅ | ✅ | ❌ স্বয়ংক্রিয় |
| `.env.example` | ফাইল | কনফিগ টেমপ্লেট | ✅ | ✅ | ✅ নতুন ভেরিয়েবল যোগ করতে পারেন |
| `.env` | ফাইল | সত্যিকারের সিক্রেট | ✅ | ❌ | ✅ আপনার credentials |
| `.gitignore` | ফাইল | গিট ইগনোর রুলস | ✅ | ✅ | ✅ প্রয়োজন অনুযায়ী |
| `README.md` | ফাইল | প্রজেক্ট ডকুমেন্ট | ✅ | ✅ | ✅ আপডেট করুন |
| `SETUP.md` | ফাইল | সেটআপ নির্দেশনা | ✅ | ✅ | ✅ আপডেট করুন |
| `tsconfig.json` | ফাইল | TS বেস কনফিগ | ✅ | ✅ | ❌ সাধারণত না |
| `.prettierrc` | ফাইল | কোড ফরম্যাটিং | ✅ | ✅ | ✅ টিম রুল পরিবর্তন |
| `.npmrc` | ফাইল | npm কনফিগ | ✅ | ✅ | ❌ সাধারণত না |
| `.dockerignore` | ফাইল | ডকার ইগনোর | ✅ | ✅ | ✅ ভবিষ্যত ব্যবহার |
| `components.json` | ফাইল | shadcn/ui কনফিগ | ✅ | ✅ | ✅ প্রয়োজন অনুযায়ী |
| `node_modules/` | ফোল্ডার | রুট ডেপেন্ডেন্সি | ✅ | ❌ | ❌ npm install স্বয়ংক্রিয় |
| `.git/` | ফোল্ডার | গিট হিস্টরি | ✅ | N/A | ❌ স্পর্শ করবেন না |

---

## 📦 Backend এবং Frontend এর নিজস্ব ফাইল

### Backend (`backend/` ফোল্ডার)
| ফাইল | উদ্দেশ্য | সম্পাদনা? |
|---|---|---|
| `package.json` | Backend নির্ভরতা | ✅ নতুন npm প্যাকেজ যোগ করতে পারেন |
| `package-lock.json` | npm লক | ❌ স্বয়ংক্রিয় |
| `tsconfig.json` | Backend TS কনফিগ | ❌ সাধারণত না |
| `.env.example` | Backend কনফিগ টেমপ্লেট | ✅ নতুন ভেরিয়েবল যোগ করতে পারেন |
| `.env` | Backend সিক্রেট | ✅ আপনার credentials |
| `vercel.json` | Vercel ডিপ্লয়মেন্ট | ✅ প্রয়োজন অনুযায়ী |
| `server/` | Express সার্ভার কোড | ✅ প্রধান কাজের জায়গা |
| `node_modules/` | Backend ডেপেন্ডেন্সি | ❌ npm install স্বয়ংক্রিয় |

### Frontend (`frontend/` ফোল্ডার)
| ফাইল | উদ্দেশ্য | সম্পাদনা? |
|---|---|---|
| `package.json` | Frontend নির্ভরতা | ✅ নতুন npm প্যাকেজ যোগ করতে পারেন |
| `package-lock.json` | npm লক | ❌ স্বয়ংক্রিয় |
| `tsconfig.json` | Frontend TS কনফিগ | ❌ সাধারণত না |
| `vite.config.ts` | Vite বিল্ড কনফিগ | ✅ প্রয়োজন অনুযায়ী |
| `tailwind.config.ts` | TailwindCSS কনফিগ | ✅ কাস্টম স্টাইল যোগ করতে পারেন |
| `postcss.config.js` | PostCSS প্লাগইন | ❌ সাধারণত না |
| `.env.example` | Frontend কনফিগ টেমপ্লেট | ✅ নতুন ভেরিয়েবল যোগ করতে পারেন |
| `.env` | Frontend সিক্রেট | ✅ আপনার credentials |
| `vercel.json` | Vercel ডিপ্লয়মেন্ট | ✅ প্রয়োজন অনুযায়ী |
| `index.html` | মেইন HTML | ✅ প্রয়োজন অনুযায়ী |
| `public/` | স্ট্যাটিক অ্যাসেট | ✅ ইমেজ, ফাইল যোগ করুন |
| `src/` | React কম্পোনেন্ট | ✅ প্রধান কাজের জায়গা |
| `node_modules/` | Frontend ডেপেন্ডেন্সি | ❌ npm install স্বয়ংক্রিয় |

---

## 🎯 কোন ফাইল কোথায় রাখবেন - সিদ্ধান্ত গাছ

```
নতুন ফাইল যোগ করতে চান?
│
├─ কি এটি "গোপনীয়" ডেটা? (API keys, passwords, etc)
│  ├─ হ্যাঁ → .env ফাইলে (রুট, backend, বা frontend)
│  └─ না → এর পরের প্রশ্নে যান
│
├─ কি এটি ব্যাকএন্ড কোড?
│  ├─ হ্যাঁ → backend/server/ ফোল্ডারে
│  └─ না → এর পরের প্রশ্নে যান
│
├─ কি এটি ফ্রন্টএন্ড কোড?
│  ├─ হ্যাঁ → frontend/src/ ফোল্ডারে
│  └─ না → এর পরের প্রশ্নে যান
│
├─ কি এটি উভয়ের জন্য প্রয়োজনীয় (ইউটিলিটি, type)?
│  ├─ হ্যাঁ → উভয় জায়গায় রাখুন (নতুন package বা shared structure)
│  └─ না → এর পরের প্রশ্নে যান
│
├─ কি এটি ডকুমেন্টেশন?
│  ├─ হ্যাঁ → রুটে .md ফাইল হিসেবে
│  └─ না → এর পরের প্রশ্নে যান
│
└─ কি এটি সাধারণ কনফিগারেশন?
   ├─ হ্যাঁ → রুটে রাখুন (package.json, .prettierrc, etc)
   └─ না → প্রজেক্ট শুরু করার আগে পরিকল্পনা করুন
```

---

## 🚀 দ্রুত নির্দেশনা

### আমি একটি নতুন API endpoint যোগ করতে চাই
→ `backend/server/routes/` এ নতুন ফাইল যোগ করুন

### আমি একটি নতুন React কম্পোনেন্ট তৈরি করতে চাই
→ `frontend/src/components/` এ নতুন ফাইল যোগ করুন

### আমি একটি নতুন ভেরিয়েবল .env এ যোগ করতে চাই
→ প্রথমে `.env.example` এ যোগ করুন, তারপর `.env` এ

### আমি Backend বা Frontend এর নতুন প্যাকেজ চাই
→ `cd backend` বা `cd frontend` এ গিয়ে `npm install package-name` চালান

### আমি সার্ভার চালাতে চাই
→ রুটে গিয়ে `npm run dev` চালান (উভয় চালু হবে)

### আমি শুধু Backend চালাতে চাই
→ `npm run dev --prefix backend`

### আমি শুধু Frontend চালাতে চাই
→ `npm run dev --prefix frontend`

---

## 🔍 রুট package.json এ কী থাকে?

```json
{
  "name": "bd-ticketpro",
  "scripts": {
    "install:all": "npm install --prefix backend && npm install --prefix frontend",
    "dev": "npm run dev --prefix backend & npm run dev --prefix frontend",
    "dev:backend": "npm run dev --prefix backend",
    "dev:frontend": "npm run dev --prefix frontend",
    "build:all": "npm run build --prefix backend && npm run build --prefix frontend",
    "build:backend": "npm run build --prefix backend",
    "build:frontend": "npm run build --prefix frontend"
  }
}
```

---

## ✅ চেকলিস্ট - সবকিছু সঠিক?

- [ ] `backend/` ফোল্ডার আছে
- [ ] `frontend/` ফোল্ডার আছে
- [ ] `backend/package.json` আছে
- [ ] `frontend/package.json` আছে
- [ ] রুটে `package.json` আছে
- [ ] `.env.example` রুটে আছে
- [ ] `backend/.env.example` আছে
- [ ] `frontend/.env.example` আছে
- [ ] README.md আছে
- [ ] SETUP.md আছে
- [ ] `.gitignore` আছে (.env, node_modules, এর সাথে)

**সবকিছু চেক হলে - আপনি প্রস্তুত! ✨**
