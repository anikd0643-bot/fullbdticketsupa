// Database schema - now using Supabase
// This file is kept for backward compatibility
// All database operations are handled through Supabase client in routes

export const db = null; // No longer using SQLite

export function initializeDatabase() {
  console.log("Database initialization: Using Supabase instead of local SQLite");
}

export function migrateDatabase() {
  console.log("Database migration: Using Supabase migrations");
}
