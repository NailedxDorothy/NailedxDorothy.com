import { 
  type User, type InsertUser,
  type Appointment, type InsertAppointment,
  type BlockedSlot, type InsertBlockedSlot,
  users, appointments, blockedSlots
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAppointments(): Promise<Appointment[]>;
  getAppointmentsByDate(date: string): Promise<Appointment[]>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointmentPayment(id: string, stripePaymentId: string | null): Promise<Appointment | undefined>;
  deleteAppointment(id: string): Promise<void>;
  
  getBlockedSlots(): Promise<BlockedSlot[]>;
  getBlockedSlotsByDate(date: string): Promise<BlockedSlot[]>;
  createBlockedSlot(slot: InsertBlockedSlot): Promise<BlockedSlot>;
  deleteBlockedSlot(date: string, time: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAppointments(): Promise<Appointment[]> {
    return await db.select().from(appointments).orderBy(appointments.date, appointments.time);
  }

  async getAppointmentsByDate(date: string): Promise<Appointment[]> {
    return await db.select().from(appointments).where(eq(appointments.date, date));
  }

  async createAppointment(appointment: InsertAppointment): Promise<Appointment> {
    const [newAppointment] = await db.insert(appointments).values(appointment).returning();
    return newAppointment;
  }

  async updateAppointmentPayment(id: string, stripePaymentId: string | null): Promise<Appointment | undefined> {
    const [updated] = await db
      .update(appointments)
      .set({ depositPaid: true, ...(stripePaymentId && { stripePaymentId }) })
      .where(eq(appointments.id, id))
      .returning();
    return updated;
  }

  async deleteAppointment(id: string): Promise<void> {
    await db.delete(appointments).where(eq(appointments.id, id));
  }

  async getBlockedSlots(): Promise<BlockedSlot[]> {
    return await db.select().from(blockedSlots);
  }

  async getBlockedSlotsByDate(date: string): Promise<BlockedSlot[]> {
    return await db.select().from(blockedSlots).where(eq(blockedSlots.date, date));
  }

  async createBlockedSlot(slot: InsertBlockedSlot): Promise<BlockedSlot> {
    const existing = await db
      .select()
      .from(blockedSlots)
      .where(and(eq(blockedSlots.date, slot.date), eq(blockedSlots.time, slot.time)));
    
    if (existing.length > 0) {
      return existing[0];
    }
    
    const [newSlot] = await db.insert(blockedSlots).values(slot).returning();
    return newSlot;
  }

  async deleteBlockedSlot(date: string, time: string): Promise<void> {
    await db
      .delete(blockedSlots)
      .where(and(eq(blockedSlots.date, date), eq(blockedSlots.time, time)));
  }
}

export const storage = new DatabaseStorage();
