import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Master Data Tables

export const suppliers = pgTable("suppliers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  locationId: varchar("location_id").references(() => locations.id),
  gstNumber: text("gst_number"),
  contactDetails: text("contact_details"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const buyers = pgTable("buyers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  locationId: varchar("location_id").references(() => locations.id),
  contactDetails: text("contact_details"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const locations = pgTable("locations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  address: text("address"),
  state: text("state"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const commodities = pgTable("commodities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  description: text("description"),
  baseUnit: text("base_unit").notNull().default('kgs'), // kgs, quintals, metric-tons
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const vehicles = pgTable("vehicles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  vehicleNumber: text("vehicle_number").notNull().unique(),
  driverName: text("driver_name"),
  driverContact: text("driver_contact"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Purchase Order Table

export const purchaseOrders = pgTable("purchase_orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  poNumber: text("po_number").notNull().unique(),
  buyerId: varchar("buyer_id").references(() => buyers.id).notNull(),
  poDate: timestamp("po_date").notNull(),
  paymentTerms: integer("payment_terms"), // days
  deliveryLocationId: varchar("delivery_location_id").references(() => locations.id),
  commodityId: varchar("commodity_id").references(() => commodities.id).notNull(),
  gstRate: decimal("gst_rate", { precision: 5, scale: 2 }).notNull(), // percentage
  ratePerUnit: decimal("rate_per_unit", { precision: 12, scale: 2 }).notNull(),
  unit: text("unit").notNull(), // kgs, quintals, metric-tons
  quantity: decimal("quantity", { precision: 12, scale: 2 }).notNull(),
  leftQuantity: decimal("left_quantity", { precision: 12, scale: 2 }).notNull(), // remaining quantity
  totalValue: decimal("total_value", { precision: 15, scale: 2 }).notNull(),
  remarks: text("remarks"),
  status: text("status").notNull().default('active'), // active, closed
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Deal Table

export const deals = pgTable("deals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dealNumber: text("deal_number").notNull().unique(),
  dealType: text("deal_type").notNull(), // Direct Deal, Bill Discounter
  hasPo: boolean("has_po").notNull(),
  poId: varchar("po_id").references(() => purchaseOrders.id),
  vehicleId: varchar("vehicle_id").references(() => vehicles.id).notNull(),
  dealDate: timestamp("deal_date").notNull(),
  status: text("status").notNull().default('pending'), // pending, accepted, rejected, completed
  rejectionReason: text("rejection_reason"),
  createdBy: text("created_by").notNull(), // marketing person name
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Purchase Transaction Table

export const purchaseTransactions = pgTable("purchase_transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dealId: varchar("deal_id").references(() => deals.id).notNull(),
  supplierId: varchar("supplier_id").references(() => suppliers.id).notNull(),
  commodityId: varchar("commodity_id").references(() => commodities.id).notNull(),
  bags: integer("bags"),
  ratePerUnit: decimal("rate_per_unit", { precision: 12, scale: 2 }).notNull(),
  unit: text("unit").notNull(),
  quantity: decimal("quantity", { precision: 12, scale: 2 }).notNull(),
  gstRate: decimal("gst_rate", { precision: 5, scale: 2 }).notNull(),
  totalValue: decimal("total_value", { precision: 15, scale: 2 }).notNull(),
  purchaseDate: timestamp("purchase_date").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Sale Transaction Table

export const saleTransactions = pgTable("sale_transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dealId: varchar("deal_id").references(() => deals.id).notNull(),
  buyerId: varchar("buyer_id").references(() => buyers.id).notNull(),
  commodityId: varchar("commodity_id").references(() => commodities.id).notNull(),
  bags: integer("bags"),
  ratePerUnit: decimal("rate_per_unit", { precision: 12, scale: 2 }).notNull(),
  unit: text("unit").notNull(),
  quantity: decimal("quantity", { precision: 12, scale: 2 }).notNull(),
  gstRate: decimal("gst_rate", { precision: 5, scale: 2 }).notNull(),
  totalValue: decimal("total_value", { precision: 15, scale: 2 }).notNull(),
  saleDate: timestamp("sale_date").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Debit Note Table

export const debitNotes = pgTable("debit_notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dealId: varchar("deal_id").references(() => deals.id).notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  date: timestamp("date").notNull(),
  remarks: text("remarks"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Credit Note Table

export const creditNotes = pgTable("credit_notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dealId: varchar("deal_id").references(() => deals.id).notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  date: timestamp("date").notNull(),
  remarks: text("remarks"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Payment Table

export const payments = pgTable("payments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dealId: varchar("deal_id").references(() => deals.id).notNull(),
  supplierId: varchar("supplier_id").references(() => suppliers.id).notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  paymentDate: timestamp("payment_date").notNull(),
  status: text("status").notNull().default('pending'), // pending, completed
  remarks: text("remarks"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Receipt Table

export const receipts = pgTable("receipts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dealId: varchar("deal_id").references(() => deals.id).notNull(),
  buyerId: varchar("buyer_id").references(() => buyers.id).notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  receiptDate: timestamp("receipt_date").notNull(),
  status: text("status").notNull().default('pending'), // pending, completed
  remarks: text("remarks"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// GRN (Goods Receipt Note) Table

export const grns = pgTable("grns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dealId: varchar("deal_id").references(() => deals.id).notNull(),
  vehicleId: varchar("vehicle_id").references(() => vehicles.id).notNull(),
  grnDate: timestamp("grn_date").notNull(),
  partyName: text("party_name").notNull(),
  quantity: decimal("quantity", { precision: 12, scale: 2 }).notNull(),
  qualityDeduction: decimal("quality_deduction", { precision: 12, scale: 2 }),
  mandiCessPaid: boolean("mandi_cess_paid").notNull().default(false),
  mandiCessAmount: decimal("mandi_cess_amount", { precision: 12, scale: 2 }),
  remarks: text("remarks"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations

export const suppliersRelations = relations(suppliers, ({ one, many }) => ({
  location: one(locations, {
    fields: [suppliers.locationId],
    references: [locations.id],
  }),
  purchaseTransactions: many(purchaseTransactions),
  payments: many(payments),
}));

export const buyersRelations = relations(buyers, ({ one, many }) => ({
  location: one(locations, {
    fields: [buyers.locationId],
    references: [locations.id],
  }),
  purchaseOrders: many(purchaseOrders),
  saleTransactions: many(saleTransactions),
  receipts: many(receipts),
}));

export const locationsRelations = relations(locations, ({ many }) => ({
  suppliers: many(suppliers),
  buyers: many(buyers),
  purchaseOrders: many(purchaseOrders),
}));

export const commoditiesRelations = relations(commodities, ({ many }) => ({
  purchaseOrders: many(purchaseOrders),
  purchaseTransactions: many(purchaseTransactions),
  saleTransactions: many(saleTransactions),
}));

export const vehiclesRelations = relations(vehicles, ({ many }) => ({
  deals: many(deals),
  grns: many(grns),
}));

export const purchaseOrdersRelations = relations(purchaseOrders, ({ one, many }) => ({
  buyer: one(buyers, {
    fields: [purchaseOrders.buyerId],
    references: [buyers.id],
  }),
  deliveryLocation: one(locations, {
    fields: [purchaseOrders.deliveryLocationId],
    references: [locations.id],
  }),
  commodity: one(commodities, {
    fields: [purchaseOrders.commodityId],
    references: [commodities.id],
  }),
  deals: many(deals),
}));

export const dealsRelations = relations(deals, ({ one, many }) => ({
  purchaseOrder: one(purchaseOrders, {
    fields: [deals.poId],
    references: [purchaseOrders.id],
  }),
  vehicle: one(vehicles, {
    fields: [deals.vehicleId],
    references: [vehicles.id],
  }),
  purchaseTransactions: many(purchaseTransactions),
  saleTransactions: many(saleTransactions),
  debitNotes: many(debitNotes),
  creditNotes: many(creditNotes),
  payments: many(payments),
  receipts: many(receipts),
  grns: many(grns),
}));

export const purchaseTransactionsRelations = relations(purchaseTransactions, ({ one }) => ({
  deal: one(deals, {
    fields: [purchaseTransactions.dealId],
    references: [deals.id],
  }),
  supplier: one(suppliers, {
    fields: [purchaseTransactions.supplierId],
    references: [suppliers.id],
  }),
  commodity: one(commodities, {
    fields: [purchaseTransactions.commodityId],
    references: [commodities.id],
  }),
}));

export const saleTransactionsRelations = relations(saleTransactions, ({ one }) => ({
  deal: one(deals, {
    fields: [saleTransactions.dealId],
    references: [deals.id],
  }),
  buyer: one(buyers, {
    fields: [saleTransactions.buyerId],
    references: [buyers.id],
  }),
  commodity: one(commodities, {
    fields: [saleTransactions.commodityId],
    references: [commodities.id],
  }),
}));

export const debitNotesRelations = relations(debitNotes, ({ one }) => ({
  deal: one(deals, {
    fields: [debitNotes.dealId],
    references: [deals.id],
  }),
}));

export const creditNotesRelations = relations(creditNotes, ({ one }) => ({
  deal: one(deals, {
    fields: [creditNotes.dealId],
    references: [deals.id],
  }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  deal: one(deals, {
    fields: [payments.dealId],
    references: [deals.id],
  }),
  supplier: one(suppliers, {
    fields: [payments.supplierId],
    references: [suppliers.id],
  }),
}));

export const receiptsRelations = relations(receipts, ({ one }) => ({
  deal: one(deals, {
    fields: [receipts.dealId],
    references: [deals.id],
  }),
  buyer: one(buyers, {
    fields: [receipts.buyerId],
    references: [buyers.id],
  }),
}));

export const grnsRelations = relations(grns, ({ one }) => ({
  deal: one(deals, {
    fields: [grns.dealId],
    references: [deals.id],
  }),
  vehicle: one(vehicles, {
    fields: [grns.vehicleId],
    references: [vehicles.id],
  }),
}));

// Insert Schemas

export const insertSupplierSchema = createInsertSchema(suppliers).omit({
  id: true,
  createdAt: true,
});

export const insertBuyerSchema = createInsertSchema(buyers).omit({
  id: true,
  createdAt: true,
});

export const insertLocationSchema = createInsertSchema(locations).omit({
  id: true,
  createdAt: true,
});

export const insertCommoditySchema = createInsertSchema(commodities).omit({
  id: true,
  createdAt: true,
});

export const insertVehicleSchema = createInsertSchema(vehicles).omit({
  id: true,
  createdAt: true,
});

export const insertPurchaseOrderSchema = createInsertSchema(purchaseOrders).omit({
  id: true,
  createdAt: true,
  leftQuantity: true,
});

export const insertDealSchema = createInsertSchema(deals).omit({
  id: true,
  createdAt: true,
  dealNumber: true,
});

export const insertPurchaseTransactionSchema = createInsertSchema(purchaseTransactions).omit({
  id: true,
  createdAt: true,
});

export const insertSaleTransactionSchema = createInsertSchema(saleTransactions).omit({
  id: true,
  createdAt: true,
});

export const insertDebitNoteSchema = createInsertSchema(debitNotes).omit({
  id: true,
  createdAt: true,
});

export const insertCreditNoteSchema = createInsertSchema(creditNotes).omit({
  id: true,
  createdAt: true,
});

export const insertPaymentSchema = createInsertSchema(payments).omit({
  id: true,
  createdAt: true,
});

export const insertReceiptSchema = createInsertSchema(receipts).omit({
  id: true,
  createdAt: true,
});

export const insertGrnSchema = createInsertSchema(grns).omit({
  id: true,
  createdAt: true,
});

// Types

export type Supplier = typeof suppliers.$inferSelect;
export type InsertSupplier = z.infer<typeof insertSupplierSchema>;

export type Buyer = typeof buyers.$inferSelect;
export type InsertBuyer = z.infer<typeof insertBuyerSchema>;

export type Location = typeof locations.$inferSelect;
export type InsertLocation = z.infer<typeof insertLocationSchema>;

export type Commodity = typeof commodities.$inferSelect;
export type InsertCommodity = z.infer<typeof insertCommoditySchema>;

export type Vehicle = typeof vehicles.$inferSelect;
export type InsertVehicle = z.infer<typeof insertVehicleSchema>;

export type PurchaseOrder = typeof purchaseOrders.$inferSelect;
export type InsertPurchaseOrder = z.infer<typeof insertPurchaseOrderSchema>;

export type Deal = typeof deals.$inferSelect;
export type InsertDeal = z.infer<typeof insertDealSchema>;

export type PurchaseTransaction = typeof purchaseTransactions.$inferSelect;
export type InsertPurchaseTransaction = z.infer<typeof insertPurchaseTransactionSchema>;

export type SaleTransaction = typeof saleTransactions.$inferSelect;
export type InsertSaleTransaction = z.infer<typeof insertSaleTransactionSchema>;

export type DebitNote = typeof debitNotes.$inferSelect;
export type InsertDebitNote = z.infer<typeof insertDebitNoteSchema>;

export type CreditNote = typeof creditNotes.$inferSelect;
export type InsertCreditNote = z.infer<typeof insertCreditNoteSchema>;

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = z.infer<typeof insertPaymentSchema>;

export type Receipt = typeof receipts.$inferSelect;
export type InsertReceipt = z.infer<typeof insertReceiptSchema>;

export type Grn = typeof grns.$inferSelect;
export type InsertGrn = z.infer<typeof insertGrnSchema>;
