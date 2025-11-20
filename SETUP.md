# BD TicketPro - Setup Guide

## Step 1: Supabase Project Setup

### 1.1 Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Create a new project
4. Wait for project to be provisioned
5. Note down your:
   - Project URL
   - Anon Key
   - Service Role Key

### 1.2 Create Database Tables
1. Go to SQL Editor in Supabase dashboard
2. Create new query
3. Copy content from: `backend/server/database/migrations/001_initial_schema.sql`
4. Execute the query
5. Wait for all tables to be created

### 1.3 Create Auth User (Optional - for testing)
In Supabase Auth section:
1. Create new user with email and password
2. Or users can self-register through the app

## Step 2: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

### 2.1 Configure Backend .env
```env
PORT=3001
NODE_ENV=development

# Get these from Supabase dashboard
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Create your own secret
JWT_SECRET=your-super-secret-key-min-32-chars-long

# For development
CORS_ORIGIN=http://localhost:5173
```

### 2.2 Start Backend
```bash
npm run dev
```

Backend will run on: `http://localhost:3001`

Health check: `http://localhost:3001/health`

## Step 3: Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

### 3.1 Configure Frontend .env
```env
# From Supabase dashboard
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...

# Backend API URL
VITE_API_URL=http://localhost:3001/api
```

### 3.2 Start Frontend
```bash
npm run dev
```

Frontend will run on: `http://localhost:5173`

## Step 4: Test the Application

1. Open `http://localhost:5173` in your browser
2. Login with Supabase credentials
3. Navigate through dashboard, tickets, bookings
4. Create a test booking
5. Add a payment

## 🚀 Deployment to Vercel

### Backend Deployment

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin master
   ```

2. **Vercel Setup:**
   - Go to [vercel.com](https://vercel.com)
   - Connect GitHub repository
   - Import project
   - Select "backend" as root directory
   - Add environment variables:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`
     - `JWT_SECRET`
   - Deploy

3. **Get Backend URL:**
   After deployment, you'll get: `https://your-app-name.vercel.app`

### Frontend Deployment

1. **Update Backend URL:**
   In `frontend/.env.production` (or Vercel environment):
   ```env
   VITE_API_URL=https://your-backend-app.vercel.app/api
   ```

2. **Vercel Setup:**
   - In Vercel dashboard, import the same GitHub repo
   - Select "frontend" as root directory
   - Add environment variables:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
     - `VITE_API_URL=https://your-backend-app.vercel.app/api`
   - Deploy

3. **Access Your App:**
   After deployment: `https://your-frontend-app.vercel.app`

## 📋 Database Migration on Production

When deploying to production Supabase:

1. Go to Supabase dashboard
2. Select your production project
3. Go to SQL Editor
4. Create new query
5. Paste the content from: `backend/server/database/migrations/001_initial_schema.sql`
6. Execute

All tables will be created automatically!

## ✅ Verification Checklist

- [ ] Supabase project created
- [ ] Database tables created
- [ ] Backend environment variables configured
- [ ] Backend running on port 3001
- [ ] Frontend environment variables configured
- [ ] Frontend running on port 5173
- [ ] Can login with Supabase credentials
- [ ] Can create bookings
- [ ] Can process payments

## 🔧 Common Issues

### Backend won't start
- Check `VITE_SUPABASE_URL` and keys are correct
- Verify `JWT_SECRET` is set
- Check port 3001 is not in use

### Frontend can't connect to API
- Check `VITE_API_URL` is correct
- Verify backend is running
- Check CORS configuration

### Database operations fail
- Ensure migrations were executed
- Check Supabase service role key
- Verify RLS policies are not blocking requests

### Authentication errors
- Ensure user exists in Supabase Auth
- Check JWT_SECRET matches on backend
- Verify auth tokens are being sent in API calls

## 📞 Support

For more help, check:
- Supabase documentation: https://supabase.com/docs
- Express.js docs: https://expressjs.com
- React docs: https://react.dev
