import { Router } from "express";
import { supabaseServiceClient } from "../database/supabase";
import { authenticate, requirePermission } from "../middleware/auth";
import { z } from "zod";
const router = Router();
// Validation schemas
const createBookingSchema = z.object({
    user_id: z.string().uuid(),
    agency_id: z.string().uuid(),
    total_passengers: z.number().positive(),
    total_amount: z.number().positive(),
    currency: z.string().default("BDT"),
});
const updateBookingSchema = z.object({
    status: z
        .enum(["pending", "confirmed", "cancelled"])
        .optional(),
    payment_status: z
        .enum(["unpaid", "partial", "paid"])
        .optional(),
    notes: z.string().optional(),
});
// Apply authentication
router.use(authenticate);
// Get all bookings
router.get("/", async (req, res) => {
    try {
        const { user_id, agency_id, status, limit = 50, offset = 0 } = req.query;
        let query = supabaseServiceClient.from("bookings").select("*");
        if (user_id) {
            query = query.eq("user_id", user_id);
        }
        if (agency_id) {
            query = query.eq("agency_id", agency_id);
        }
        if (status) {
            query = query.eq("status", status);
        }
        const { data, error, count } = await query
            .range(Number(offset), Number(offset) + Number(limit) - 1)
            .order("created_at", { ascending: false });
        if (error)
            throw error;
        res.json({
            data,
            pagination: {
                offset: Number(offset),
                limit: Number(limit),
                total: count,
            },
        });
    }
    catch (error) {
        console.error("Error fetching bookings:", error);
        res.status(500).json({ error: "Failed to fetch bookings" });
    }
});
// Get single booking with tickets
router.get("/:id", async (req, res) => {
    try {
        const { data: booking, error: bookingError } = await supabaseServiceClient
            .from("bookings")
            .select("*")
            .eq("id", req.params.id)
            .single();
        if (bookingError)
            throw bookingError;
        const { data: tickets, error: ticketsError } = await supabaseServiceClient
            .from("tickets")
            .select("*")
            .eq("booking_id", req.params.id);
        if (ticketsError)
            throw ticketsError;
        res.json({
            ...booking,
            tickets,
        });
    }
    catch (error) {
        console.error("Error fetching booking:", error);
        res.status(404).json({ error: "Booking not found" });
    }
});
// Create booking
router.post("/", requirePermission("admin,agent"), async (req, res) => {
    try {
        const validated = createBookingSchema.parse(req.body);
        const booking_number = `BK-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const { data, error } = await supabaseServiceClient
            .from("bookings")
            .insert([
            {
                ...validated,
                booking_number,
                status: "pending",
                payment_status: "unpaid",
            },
        ])
            .select()
            .single();
        if (error)
            throw error;
        res.status(201).json(data);
    }
    catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error("Error creating booking:", error);
        res.status(500).json({ error: "Failed to create booking" });
    }
});
// Update booking
router.patch("/:id", requirePermission("admin,agent"), async (req, res) => {
    try {
        const validated = updateBookingSchema.parse(req.body);
        const { data, error } = await supabaseServiceClient
            .from("bookings")
            .update(validated)
            .eq("id", req.params.id)
            .select()
            .single();
        if (error)
            throw error;
        res.json(data);
    }
    catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error("Error updating booking:", error);
        res.status(500).json({ error: "Failed to update booking" });
    }
});
// Cancel booking
router.post("/:id/cancel", requirePermission("admin,agent"), async (req, res) => {
    try {
        // Update booking status
        const { error: bookingError } = await supabaseServiceClient
            .from("bookings")
            .update({ status: "cancelled" })
            .eq("id", req.params.id);
        if (bookingError)
            throw bookingError;
        // Cancel all associated tickets
        const { error: ticketsError } = await supabaseServiceClient
            .from("tickets")
            .update({ status: "cancelled" })
            .eq("booking_id", req.params.id);
        if (ticketsError)
            throw ticketsError;
        const { data, error } = await supabaseServiceClient
            .from("bookings")
            .select("*")
            .eq("id", req.params.id)
            .single();
        if (error)
            throw error;
        res.json(data);
    }
    catch (error) {
        console.error("Error cancelling booking:", error);
        res.status(500).json({ error: "Failed to cancel booking" });
    }
});
// Delete booking (admin only)
router.delete("/:id", requirePermission("admin"), async (req, res) => {
    try {
        // First delete all associated tickets
        const { error: ticketsError } = await supabaseServiceClient
            .from("tickets")
            .delete()
            .eq("booking_id", req.params.id);
        if (ticketsError)
            throw ticketsError;
        // Then delete the booking
        const { error } = await supabaseServiceClient
            .from("bookings")
            .delete()
            .eq("id", req.params.id);
        if (error)
            throw error;
        res.json({ message: "Booking deleted successfully" });
    }
    catch (error) {
        console.error("Error deleting booking:", error);
        res.status(500).json({ error: "Failed to delete booking" });
    }
});
export default router;
//# sourceMappingURL=supabase-bookings.js.map