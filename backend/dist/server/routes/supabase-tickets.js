import { Router } from "express";
import { supabaseServiceClient } from "../database/supabase";
import { authenticate, requirePermission } from "../middleware/auth";
import { z } from "zod";
const router = Router();
// Validation schemas
const createTicketSchema = z.object({
    booking_id: z.string().uuid(),
    airline: z.string().min(2),
    flight_number: z.string().min(1),
    departure_date: z.string().datetime(),
    arrival_date: z.string().datetime(),
    from_city: z.string().min(2),
    to_city: z.string().min(2),
    passenger_name: z.string().min(2),
    passenger_phone: z.string().optional(),
    passenger_email: z.string().email().optional(),
    seat_number: z.string().optional(),
    price: z.number().positive(),
});
// Apply authentication
router.use(authenticate);
// Get all tickets
router.get("/", async (req, res) => {
    try {
        const { booking_id, airline, status, limit = 50, offset = 0 } = req.query;
        let query = supabaseServiceClient.from("tickets").select("*");
        if (booking_id) {
            query = query.eq("booking_id", booking_id);
        }
        if (airline) {
            query = query.ilike("airline", `%${airline}%`);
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
        console.error("Error fetching tickets:", error);
        res.status(500).json({ error: "Failed to fetch tickets" });
    }
});
// Get single ticket
router.get("/:id", async (req, res) => {
    try {
        const { data, error } = await supabaseServiceClient
            .from("tickets")
            .select("*")
            .eq("id", req.params.id)
            .single();
        if (error)
            throw error;
        res.json(data);
    }
    catch (error) {
        console.error("Error fetching ticket:", error);
        res.status(404).json({ error: "Ticket not found" });
    }
});
// Create ticket
router.post("/", requirePermission("admin,agent"), async (req, res) => {
    try {
        const validated = createTicketSchema.parse(req.body);
        const ticket_number = `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const { data, error } = await supabaseServiceClient
            .from("tickets")
            .insert([
            {
                ...validated,
                ticket_number,
                status: "active",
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
        console.error("Error creating ticket:", error);
        res.status(500).json({ error: "Failed to create ticket" });
    }
});
// Update ticket
router.patch("/:id", requirePermission("admin,agent"), async (req, res) => {
    try {
        const { data, error } = await supabaseServiceClient
            .from("tickets")
            .update(req.body)
            .eq("id", req.params.id)
            .select()
            .single();
        if (error)
            throw error;
        res.json(data);
    }
    catch (error) {
        console.error("Error updating ticket:", error);
        res.status(500).json({ error: "Failed to update ticket" });
    }
});
// Cancel ticket
router.post("/:id/cancel", requirePermission("admin,agent"), async (req, res) => {
    try {
        const { data, error } = await supabaseServiceClient
            .from("tickets")
            .update({ status: "cancelled" })
            .eq("id", req.params.id)
            .select()
            .single();
        if (error)
            throw error;
        res.json(data);
    }
    catch (error) {
        console.error("Error cancelling ticket:", error);
        res.status(500).json({ error: "Failed to cancel ticket" });
    }
});
// Delete ticket (admin only)
router.delete("/:id", requirePermission("admin"), async (req, res) => {
    try {
        const { error } = await supabaseServiceClient
            .from("tickets")
            .delete()
            .eq("id", req.params.id);
        if (error)
            throw error;
        res.json({ message: "Ticket deleted successfully" });
    }
    catch (error) {
        console.error("Error deleting ticket:", error);
        res.status(500).json({ error: "Failed to delete ticket" });
    }
});
export default router;
//# sourceMappingURL=supabase-tickets.js.map