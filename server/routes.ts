import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAppointmentSchema, insertBlockedSlotSchema } from "@shared/schema";
import Stripe from "stripe";

const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Get all appointments
  app.get("/api/appointments", async (req, res) => {
    try {
      const appointments = await storage.getAppointments();
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch appointments" });
    }
  });

  // Get appointments by date
  app.get("/api/appointments/:date", async (req, res) => {
    try {
      const appointments = await storage.getAppointmentsByDate(req.params.date);
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch appointments" });
    }
  });

  // Create appointment
  app.post("/api/appointments", async (req, res) => {
    try {
      const result = insertAppointmentSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.message });
      }
      const appointment = await storage.createAppointment(result.data);
      res.json(appointment);
    } catch (error) {
      res.status(500).json({ error: "Failed to create appointment" });
    }
  });

  // Update appointment (for deposit paid status)
  app.patch("/api/appointments/:id", async (req, res) => {
    try {
      const { depositPaid } = req.body;
      if (depositPaid === true) {
        const updated = await storage.updateAppointmentPayment(req.params.id, null);
        res.json(updated);
      } else {
        res.status(400).json({ error: "Invalid update request" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to update appointment" });
    }
  });

  // Delete appointment
  app.delete("/api/appointments/:id", async (req, res) => {
    try {
      await storage.deleteAppointment(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete appointment" });
    }
  });

  // Get all blocked slots
  app.get("/api/blocked-slots", async (req, res) => {
    try {
      const slots = await storage.getBlockedSlots();
      res.json(slots);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blocked slots" });
    }
  });

  // Create blocked slot
  app.post("/api/blocked-slots", async (req, res) => {
    try {
      const result = insertBlockedSlotSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.message });
      }
      const slot = await storage.createBlockedSlot(result.data);
      res.json(slot);
    } catch (error) {
      res.status(500).json({ error: "Failed to create blocked slot" });
    }
  });

  // Delete blocked slot
  app.delete("/api/blocked-slots", async (req, res) => {
    try {
      const { date, time } = req.body;
      await storage.deleteBlockedSlot(date, time);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete blocked slot" });
    }
  });

  // Create payment intent for deposit
  app.post("/api/create-payment-intent", async (req, res) => {
    if (!stripe) {
      return res.status(500).json({ error: "Stripe not configured" });
    }

    try {
      const { amount, appointmentId } = req.body;
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amount * 100, // Convert to cents
        currency: "usd",
        metadata: { appointmentId },
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
      res.status(500).json({ error: "Failed to create payment intent" });
    }
  });

  // Confirm payment
  app.post("/api/confirm-payment", async (req, res) => {
    try {
      const { appointmentId, paymentIntentId } = req.body;
      const updated = await storage.updateAppointmentPayment(appointmentId, paymentIntentId);
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to confirm payment" });
    }
  });

  return httpServer;
}
