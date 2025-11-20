# BD TicketPro - Flight Ticket Management System

A comprehensive travel agency management system for international flight tickets and Umrah packages, built with React, Express, and Supabase. Fully Vercel-ready with separated frontend and backend.

## 📁 Project Structure

```
fullbdticket/
├── frontend/           # React + Vite Frontend App
│   ├── client/        # React components, pages, services
│   ├── public/        # Static assets
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   └── .env.example
├── backend/           # Express Backend API
│   ├── server/        # Express app, routes, middleware
│   │   ├── database/  # Supabase models & migrations
│   │   ├── routes/    # API endpoints
│   │   ├── middleware/# Auth middleware
│   │   └── index.ts   # Main server file
│   ├── shared/        # Shared types & utilities
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (free tier available)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

**Configure .env with your Supabase credentials:**
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
JWT_SECRET=your-jwt-secret
PORT=3001
```

**Run SQL migrations in Supabase:**
1. Go to Supabase Dashboard → SQL Editor
2. Create new query
3. Copy content from `server/database/migrations/001_initial_schema.sql`
4. Execute the query

**Start development server:**
```bash
npm run dev
```

Backend runs on `http://localhost:3001`

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

**Configure .env:**
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_URL=http://localhost:3001/api
```

**Start development server:**
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

## 🗄️ Database Schema

### Core Tables
- **users** - User accounts with roles (admin, agent, user)
- **agencies** - Travel agency profiles
- **bookings** - Flight booking records
- **tickets** - Individual flight tickets
- **payments** - Payment transactions

### Additional Tables
- **umrah_groups** - Umrah pilgrimage packages
- **umrah_pilgrims** - Pilgrim details
- **reports** - Business reports
- **settings** - Agency configuration

## 🔑 API Routes

### Authentication
```
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/register
```

### Tickets
```
GET    /api/tickets
GET    /api/tickets/:id
POST   /api/tickets
PATCH  /api/tickets/:id
POST   /api/tickets/:id/cancel
DELETE /api/tickets/:id
```

### Bookings
```
GET    /api/bookings
GET    /api/bookings/:id
POST   /api/bookings
PATCH  /api/bookings/:id
POST   /api/bookings/:id/cancel
DELETE /api/bookings/:id
```

### Payments
```
GET    /api/payments
GET    /api/payments/:id
POST   /api/payments
PATCH  /api/payments/:id
POST   /api/payments/:id/refund
```

## 🏗️ Building for Production

### Backend Build
```bash
cd backend
npm run build
npm start
```

### Frontend Build
```bash
cd frontend
npm run build
npm preview  # Preview production build locally
```

## 🚀 Deployment on Vercel

### Deploy Backend
1. Push backend folder to GitHub
2. Create new project on Vercel
3. Select GitHub repo, choose backend folder as root
4. Add environment variables (JWT_SECRET, Supabase keys)
5. Deploy

Backend URL: `https://your-backend.vercel.app`

### Deploy Frontend
1. Push frontend folder to GitHub
2. Create new project on Vercel
3. Select GitHub repo, choose frontend folder as root
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_API_URL=https://your-backend.vercel.app/api`
5. Deploy

Frontend URL: `https://your-frontend.vercel.app`

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Radix UI** - Component library
- **React Router** - Navigation
- **TanStack Query** - Data fetching
- **Supabase JS** - Database client

### Backend
- **Express.js** - Server framework
- **TypeScript** - Type safety
- **JWT** - Authentication
- **Zod** - Validation
- **Supabase** - Database & Auth

### Database
- **PostgreSQL** (via Supabase)
- **Row Level Security** - Authorization
- **Realtime Subscriptions** - Live updates

## ✨ Features

✅ Complete flight ticket management
✅ Multiple booking statuses
✅ Payment processing & tracking
✅ Umrah pilgrimage management
✅ Agency administration panel
✅ Role-based access control (Admin, Agent, User)
✅ Real-time notifications
✅ PDF ticket export
✅ Comprehensive reporting
✅ Mobile responsive design
✅ Dark mode support

## 🔒 Security Features

- JWT token authentication
- Row Level Security (RLS) policies
- CORS protection
- Helmet security headers
- Input validation with Zod
- XSS protection
- CSRF tokens
- Rate limiting ready

## 📝 Environment Variables

### Frontend (.env)
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
VITE_API_URL=http://localhost:3001/api (or production URL)
```

### Backend (.env)
```env
PORT=3001
NODE_ENV=development
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
JWT_SECRET=your-secret-key
CORS_ORIGIN=http://localhost:5173,https://your-frontend.vercel.app
```

## 🧪 Development Commands

### Backend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run typecheck    # Type checking
npm run format       # Format code
```

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview build
npm run lint         # Lint code
npm run format       # Format code
```

## 📚 API Documentation

Full API documentation with examples available at `/api/docs` (when deployed)

## 🐛 Troubleshooting

### Supabase Connection Issues
- Verify `VITE_SUPABASE_URL` and keys are correct
- Check Supabase project is active
- Ensure RLS policies are enabled

### CORS Errors
- Update `CORS_ORIGIN` in backend .env
- Check API URL in frontend .env
- Ensure credentials are being sent

### Database Migrations
- Run SQL migrations manually in Supabase SQL editor
- Check migrations folder for all required scripts

## 📄 License

MIT License - Build your travel agency business with this system

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first.

## 📞 Support

For issues, questions, or feature requests, please create an issue on GitHub.

### 🌍 **কান্ট্রি ম্যানেজমেন্ট**

- দেশভিত্তিক টিকেট গ্রুপিং
- টিকেট উপলব্ধতার ইন্ডিকেটর
- ইন্টারঅ্যাক্টিভ কান্ট্রি কার্ড
- মধ্যপ্রাচ্যের প্রধান দেশগুলির সাপোর্ট

### 🎫 **টিকেট ম্যানেজমেন্ট**

- ব্যাচভিত্তিক টিকেট ক্রয়
- ইনভেন্টরি ট্র্যাকিং
- স্ট্যাটাস ম্যানেজমেন্ট (Available, Locked, Sold)
- উন্নত ফিল্টারিং ও সার্চ

### 💳 **বুকিং সিস্টেম**

- 4-স্টেপ বুকিং প্রসেস
- ফুল/পার্শিয়াল পেমেন্ট অপশন
- অটো লক সিস্টেম (24 ঘন্টা)
- পেমেন্ট মেথড সাপোর্ট

### 🛒 **অ্যাডমিন ক্রয় মডিউল**

- এজেন্ট ইনফর্মেশন ম্যানেজমেন্ট
- ইনভয়েস আপলোড
- প্রফিট ক্যালকুলেশন
- পারচেজ হিস্ট্রি ট্র্যাকিং

### ⚙️ **সিস্টেম সেটিংস**

- কোম্পানি ইনফর্মেশন
- ইউজার ম্যানেজমেন্ট
- নোটিফিকেশন সেটিংস
- ব্যাকআপ ও এক্সপোর্ট

## 🚀 Tech Stack

### Frontend

- **React 18** with TypeScript
- **Vite** for build tooling
- **TailwindCSS 3** for styling
- **Framer Motion** for animations
- **Radix UI** components
- **React Router 6** for navigation
- **Tanstack Query** for data fetching

### Backend

- **Node.js** with Express
- **SQLite** database with Better-SQLite3
- **JWT** authentication
- **Zod** for validation
- **bcryptjs** for password hashing

### Development

- **TypeScript** throughout
- **ESLint** & **Prettier**
- **Vitest** for testing
- Hot reload for development

## 📦 Installation

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd bd-ticketpro

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

The application will be available at `http://localhost:8080`

### Default Login Credentials

```
Admin:   admin / admin123
Manager: manager / manager123
Staff:   staff / staff123
```

## 🏗️ Project Structure

```
bd-ticketpro/
├── client/                 # React frontend
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page components
│   ├── context/           # React Context providers
│   ├── services/          # API service layer
│   └── global.css         # Global styles
│
├── server/                # Express backend
│   ├── database/          # Database schema & models
│   ├── routes/            # API route handlers
│   ├── middleware/        # Express middleware
│   └── index.ts           # Main server file
│
├── shared/                # Shared types & interfaces
│   └── api.ts             # API type definitions
│
└── dist/                  # Production build output
```

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Server
NODE_ENV=production
PORT=8080
JWT_SECRET=your-super-secret-key

# Database
DATABASE_URL=./bd-ticketpro.db

# CORS
ALLOWED_ORIGINS=https://your-domain.com

# Features
ENABLE_EMAIL_NOTIFICATIONS=true
ENABLE_AUTO_BACKUP=true
```

### Database Setup

The application uses SQLite with automatic initialization:

```bash
# Database will be created automatically on first run
# Sample data is seeded automatically
# Database file: bd-ticketpro.db
```

## 🚀 Production Deployment

### Build for Production

```bash
# Build both client and server
npm run build

# Start production server
npm start
```

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 8080
CMD ["npm", "start"]
```

### Environment Setup

```bash
# Create production environment file
cp .env.example .env.production

# Update with production values
NODE_ENV=production
JWT_SECRET=your-production-secret
ALLOWED_ORIGINS=https://your-domain.com
```

## 📝 API Documentation

### Authentication

```bash
# Login
POST /api/auth/login
{
  "username": "admin",
  "password": "admin123"
}

# Get current user
GET /api/auth/me
Authorization: Bearer <token>
```

### Tickets

```bash
# Get all tickets
GET /api/tickets?country=KSA&status=available

# Get tickets by country
GET /api/tickets/country/KSA

# Update ticket status
PATCH /api/tickets/:id/status
{
  "status": "sold"
}
```

### Bookings

```bash
# Create booking
POST /api/bookings
{
  "ticketId": "ticket-id",
  "agentInfo": { "name": "Agent Name" },
  "passengerInfo": { "name": "Passenger", "passportNo": "123456" },
  "paymentType": "full"
}

# Update booking status
PATCH /api/bookings/:id/status
{
  "status": "confirmed"
}
```

## 🔐 Security Features

- JWT-based authentication
- Role-based access control (RBAC)
- Password hashing with bcrypt
- CORS protection
- Input validation with Zod
- SQL injection prevention
- Activity logging

## 📊 Database Schema

### Core Tables

- `users` - User accounts and roles
- `countries` - Destination countries
- `airlines` - Airline information
- `ticket_batches` - Bulk ticket purchases
- `tickets` - Individual tickets
- `bookings` - Customer bookings
- `system_settings` - Application configuration
- `activity_logs` - Audit trail

## 🔄 Backup & Recovery

### Automatic Backups

```bash
# Enable auto-backup in .env
ENABLE_AUTO_BACKUP=true
BACKUP_INTERVAL=24h
BACKUP_RETENTION=30d
```

### Manual Backup

```bash
# Export data
GET /api/settings/export/data?format=csv

# Database file backup
cp bd-ticketpro.db backup-$(date +%Y%m%d).db
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Permission Error**

   ```bash
   chmod 755 ./
   chmod 666 bd-ticketpro.db
   ```

2. **Port Already in Use**

   ```bash
   export PORT=3001
   npm run dev
   ```

3. **Build Errors**
   ```bash
   rm -rf node_modules
   npm install
   npm run build
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Create an issue on GitHub
- Email: support@bdticketpro.com
- Documentation: [docs.bdticketpro.com](https://docs.bdticketpro.com)

---

**BD TicketPro** - মধ্যপ্রাচ্যের ফ্লাইট টিকেট ব্যবসার জন্য সম্পূর্ণ সমাধান ✈️
#   a i r n e t 
 
 