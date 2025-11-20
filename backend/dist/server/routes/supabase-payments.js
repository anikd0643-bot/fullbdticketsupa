import { Router } from "express";
import { supabaseServiceClient } from "../database/supabase";
import { authenticate, requirePermission } from "../middleware/auth";
import { z } from "zod";
const router = Router();
// Validation schemas
const createPaymentSchema = z.object({
    booking_id: z.string().uuid(),
    amount: z.number().positive(),
    currency: z.string().default("BDT"),
    payment_method: z.enum(["cash", "bank_transfer", "card", "mobile_money"]),
    transaction_id: z.string().optional(),
});
// Apply authentication
router.use(authenticate);
// Get all payments
router.get("/", async (req, res) => {
    try {
        const { booking_id, status, limit = 50, offset = 0 } = req.query;
        let query = supabaseServiceClient.from("payments").select("*");
        if (booking_id) {
            query = query.eq("booking_id", booking_id);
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
        console.error("Error fetching payments:", error);
        res.status(500).json({ error: "Failed to fetch payments" });
    }
});
// Get single payment
router.get("/:id", async (req, res) => {
    try {
        const { data, error } = await supabaseServiceClient
            .from("payments")
            .select("*")
            .eq("id", req.params.id)
            .single();
        if (error)
            throw error;
        res.json(data);
    }
    catch (error) {
        console.error("Error fetching payment:", error);
        res.status(404).json({ error: "Payment not found" });
    }
});
// Create payment
router.post("/", requirePermission("admin,agent"), async (req, res) => {
    try {
        const validated = createPaymentSchema.parse(req.body);
        const { data, error } = await supabaseServiceClient
            .from("payments")
            .insert([
            {
                ...validated,
                status: "pending",
            },
        ])
            .select()
            .single();
        if (error)
            throw error;
        // Update booking payment status
        const { data: booking } = await supabaseServiceClient
            .from("bookings")
            .select("total_amount")
            .eq("id", validated.booking_id)
            .single();
        if (booking) {
            let payment_status = "partial";
            if (validated.amount >= booking.total_amount) {
                payment_status = "paid";
            }
            await supabaseServiceClient
                .from("bookings")
                .update({ payment_status })
                .eq("id", validated.booking_id);
        }
        res.status(201).json(data);
    }
    catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error("Error creating payment:", error);
        res.status(500).json({ error: "Failed to create payment" });
    }
});
// Update payment status
router.patch("/:id", requirePermission("admin"), async (req, res) => {
    try {
        const { status } = req.body;
        if (!["pending", "completed", "failed", "refunded"].includes(status)) {
            return res.status(400).json({ error: "Invalid status" });
        }
        const { data, error } = await supabaseServiceClient
            .from("payments")
            .update({ status })
            .eq("id", req.params.id)
            .select()
            .single();
        if (error)
            throw error;
        res.json(data);
    }
    catch (error) {
        console.error("Error updating payment:", error);
        res.status(500).json({ error: "Failed to update payment" });
    }
});
// Refund payment
router.post("/:id/refund", requirePermission("admin"), async (req, res) => {
    try {
        const { data, error } = await supabaseServiceClient
            .from("payments")
            .update({ status: "refunded" })
            .eq("id", req.params.id)
            .select()
            .single();
        if (error)
            throw error;
        res.json(data);
    }
    catch (error) {
        console.error("Error refunding payment:", error);
        res.status(500).json({ error: "Failed to refund payment" });
    }
});
export default router;
//# sourceMappingURL=supabase-payments.js.map