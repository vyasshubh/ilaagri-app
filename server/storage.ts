import { eq, desc, and, sql } from "drizzle-orm";
import { db } from "./db";
import {
  suppliers, buyers, locations, commodities, vehicles,
  purchaseOrders, deals, purchaseTransactions, saleTransactions,
  debitNotes, creditNotes, payments, receipts, grns,
  type Supplier, type InsertSupplier,
  type Buyer, type InsertBuyer,
  type Location, type InsertLocation,
  type Commodity, type InsertCommodity,
  type Vehicle, type InsertVehicle,
  type PurchaseOrder, type InsertPurchaseOrder,
  type Deal, type InsertDeal,
  type PurchaseTransaction, type InsertPurchaseTransaction,
  type SaleTransaction, type InsertSaleTransaction,
  type DebitNote, type InsertDebitNote,
  type CreditNote, type InsertCreditNote,
  type Payment, type InsertPayment,
  type Receipt, type InsertReceipt,
  type Grn, type InsertGrn,
} from "@shared/schema";

export interface IStorage {
  // Suppliers
  getSuppliers(): Promise<Supplier[]>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(data: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: string, data: InsertSupplier): Promise<Supplier>;
  deleteSupplier(id: string): Promise<void>;

  // Buyers
  getBuyers(): Promise<Buyer[]>;
  getBuyer(id: string): Promise<Buyer | undefined>;
  createBuyer(data: InsertBuyer): Promise<Buyer>;
  updateBuyer(id: string, data: InsertBuyer): Promise<Buyer>;
  deleteBuyer(id: string): Promise<void>;

  // Locations
  getLocations(): Promise<Location[]>;
  getLocation(id: string): Promise<Location | undefined>;
  createLocation(data: InsertLocation): Promise<Location>;
  updateLocation(id: string, data: InsertLocation): Promise<Location>;
  deleteLocation(id: string): Promise<void>;

  // Commodities
  getCommodities(): Promise<Commodity[]>;
  getCommodity(id: string): Promise<Commodity | undefined>;
  createCommodity(data: InsertCommodity): Promise<Commodity>;
  updateCommodity(id: string, data: InsertCommodity): Promise<Commodity>;
  deleteCommodity(id: string): Promise<void>;

  // Vehicles
  getVehicles(): Promise<Vehicle[]>;
  getVehicle(id: string): Promise<Vehicle | undefined>;
  createVehicle(data: InsertVehicle): Promise<Vehicle>;
  updateVehicle(id: string, data: InsertVehicle): Promise<Vehicle>;
  deleteVehicle(id: string): Promise<void>;

  // Purchase Orders
  getPurchaseOrders(): Promise<any[]>;
  getPurchaseOrder(id: string): Promise<any | undefined>;
  createPurchaseOrder(data: InsertPurchaseOrder): Promise<PurchaseOrder>;
  deletePurchaseOrder(id: string): Promise<void>;

  // Deals
  getDeals(): Promise<any[]>;
  getDeal(id: string): Promise<any | undefined>;
  createDeal(data: InsertDeal): Promise<Deal>;
  updateDealStatus(id: string, status: string, rejectionReason?: string): Promise<Deal>;

  // Dashboard Stats
  getDashboardStats(): Promise<any>;

  // Transactions
  createPurchaseTransaction(data: InsertPurchaseTransaction): Promise<PurchaseTransaction>;
  createSaleTransaction(data: InsertSaleTransaction): Promise<SaleTransaction>;
  
  // PO Quantity Management
  updatePOQuantity(poId: string, quantityUsed: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Suppliers
  async getSuppliers(): Promise<Supplier[]> {
    return await db.select().from(suppliers).orderBy(desc(suppliers.createdAt));
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    const [supplier] = await db.select().from(suppliers).where(eq(suppliers.id, id));
    return supplier;
  }

  async createSupplier(data: InsertSupplier): Promise<Supplier> {
    const [supplier] = await db.insert(suppliers).values(data).returning();
    return supplier;
  }

  async updateSupplier(id: string, data: InsertSupplier): Promise<Supplier> {
    const [supplier] = await db.update(suppliers).set(data).where(eq(suppliers.id, id)).returning();
    return supplier;
  }

  async deleteSupplier(id: string): Promise<void> {
    await db.delete(suppliers).where(eq(suppliers.id, id));
  }

  // Buyers
  async getBuyers(): Promise<Buyer[]> {
    return await db.select().from(buyers).orderBy(desc(buyers.createdAt));
  }

  async getBuyer(id: string): Promise<Buyer | undefined> {
    const [buyer] = await db.select().from(buyers).where(eq(buyers.id, id));
    return buyer;
  }

  async createBuyer(data: InsertBuyer): Promise<Buyer> {
    const [buyer] = await db.insert(buyers).values(data).returning();
    return buyer;
  }

  async updateBuyer(id: string, data: InsertBuyer): Promise<Buyer> {
    const [buyer] = await db.update(buyers).set(data).where(eq(buyers.id, id)).returning();
    return buyer;
  }

  async deleteBuyer(id: string): Promise<void> {
    await db.delete(buyers).where(eq(buyers.id, id));
  }

  // Locations
  async getLocations(): Promise<Location[]> {
    return await db.select().from(locations).orderBy(desc(locations.createdAt));
  }

  async getLocation(id: string): Promise<Location | undefined> {
    const [location] = await db.select().from(locations).where(eq(locations.id, id));
    return location;
  }

  async createLocation(data: InsertLocation): Promise<Location> {
    const [location] = await db.insert(locations).values(data).returning();
    return location;
  }

  async updateLocation(id: string, data: InsertLocation): Promise<Location> {
    const [location] = await db.update(locations).set(data).where(eq(locations.id, id)).returning();
    return location;
  }

  async deleteLocation(id: string): Promise<void> {
    await db.delete(locations).where(eq(locations.id, id));
  }

  // Commodities
  async getCommodities(): Promise<Commodity[]> {
    return await db.select().from(commodities).orderBy(desc(commodities.createdAt));
  }

  async getCommodity(id: string): Promise<Commodity | undefined> {
    const [commodity] = await db.select().from(commodities).where(eq(commodities.id, id));
    return commodity;
  }

  async createCommodity(data: InsertCommodity): Promise<Commodity> {
    const [commodity] = await db.insert(commodities).values(data).returning();
    return commodity;
  }

  async updateCommodity(id: string, data: InsertCommodity): Promise<Commodity> {
    const [commodity] = await db.update(commodities).set(data).where(eq(commodities.id, id)).returning();
    return commodity;
  }

  async deleteCommodity(id: string): Promise<void> {
    await db.delete(commodities).where(eq(commodities.id, id));
  }

  // Vehicles
  async getVehicles(): Promise<Vehicle[]> {
    return await db.select().from(vehicles).orderBy(desc(vehicles.createdAt));
  }

  async getVehicle(id: string): Promise<Vehicle | undefined> {
    const [vehicle] = await db.select().from(vehicles).where(eq(vehicles.id, id));
    return vehicle;
  }

  async createVehicle(data: InsertVehicle): Promise<Vehicle> {
    const [vehicle] = await db.insert(vehicles).values(data).returning();
    return vehicle;
  }

  async updateVehicle(id: string, data: InsertVehicle): Promise<Vehicle> {
    const [vehicle] = await db.update(vehicles).set(data).where(eq(vehicles.id, id)).returning();
    return vehicle;
  }

  async deleteVehicle(id: string): Promise<void> {
    await db.delete(vehicles).where(eq(vehicles.id, id));
  }

  // Purchase Orders
  async getPurchaseOrders(): Promise<any[]> {
    const pos = await db
      .select({
        id: purchaseOrders.id,
        poNumber: purchaseOrders.poNumber,
        buyerId: purchaseOrders.buyerId,
        buyerName: buyers.name,
        poDate: purchaseOrders.poDate,
        paymentTerms: purchaseOrders.paymentTerms,
        deliveryLocationId: purchaseOrders.deliveryLocationId,
        commodityId: purchaseOrders.commodityId,
        commodityName: commodities.name,
        gstRate: purchaseOrders.gstRate,
        ratePerUnit: purchaseOrders.ratePerUnit,
        unit: purchaseOrders.unit,
        quantity: purchaseOrders.quantity,
        leftQuantity: purchaseOrders.leftQuantity,
        totalValue: purchaseOrders.totalValue,
        remarks: purchaseOrders.remarks,
        status: purchaseOrders.status,
        createdAt: purchaseOrders.createdAt,
      })
      .from(purchaseOrders)
      .leftJoin(buyers, eq(purchaseOrders.buyerId, buyers.id))
      .leftJoin(commodities, eq(purchaseOrders.commodityId, commodities.id))
      .orderBy(desc(purchaseOrders.createdAt));
    return pos;
  }

  async getPurchaseOrder(id: string): Promise<any | undefined> {
    const [po] = await db
      .select({
        id: purchaseOrders.id,
        poNumber: purchaseOrders.poNumber,
        buyerId: purchaseOrders.buyerId,
        buyerName: buyers.name,
        poDate: purchaseOrders.poDate,
        paymentTerms: purchaseOrders.paymentTerms,
        deliveryLocationId: purchaseOrders.deliveryLocationId,
        commodityId: purchaseOrders.commodityId,
        commodityName: commodities.name,
        gstRate: purchaseOrders.gstRate,
        ratePerUnit: purchaseOrders.ratePerUnit,
        unit: purchaseOrders.unit,
        quantity: purchaseOrders.quantity,
        leftQuantity: purchaseOrders.leftQuantity,
        totalValue: purchaseOrders.totalValue,
        remarks: purchaseOrders.remarks,
        status: purchaseOrders.status,
        createdAt: purchaseOrders.createdAt,
      })
      .from(purchaseOrders)
      .leftJoin(buyers, eq(purchaseOrders.buyerId, buyers.id))
      .leftJoin(commodities, eq(purchaseOrders.commodityId, commodities.id))
      .where(eq(purchaseOrders.id, id));
    return po;
  }

  async createPurchaseOrder(data: InsertPurchaseOrder): Promise<PurchaseOrder> {
    const [po] = await db
      .insert(purchaseOrders)
      .values({
        ...data,
        leftQuantity: data.quantity,
      })
      .returning();
    return po;
  }

  async deletePurchaseOrder(id: string): Promise<void> {
    await db.delete(purchaseOrders).where(eq(purchaseOrders.id, id));
  }

  // Deals
  async getDeals(): Promise<any[]> {
    const dealsList = await db
      .select({
        id: deals.id,
        dealNumber: deals.dealNumber,
        dealType: deals.dealType,
        hasPo: deals.hasPo,
        poId: deals.poId,
        vehicleId: deals.vehicleId,
        vehicleNumber: vehicles.vehicleNumber,
        dealDate: deals.dealDate,
        status: deals.status,
        rejectionReason: deals.rejectionReason,
        createdBy: deals.createdBy,
        createdAt: deals.createdAt,
      })
      .from(deals)
      .leftJoin(vehicles, eq(deals.vehicleId, vehicles.id))
      .orderBy(desc(deals.createdAt));
    return dealsList;
  }

  async getDeal(id: string): Promise<any | undefined> {
    const [deal] = await db
      .select({
        id: deals.id,
        dealNumber: deals.dealNumber,
        dealType: deals.dealType,
        hasPo: deals.hasPo,
        poId: deals.poId,
        vehicleId: deals.vehicleId,
        vehicleNumber: vehicles.vehicleNumber,
        dealDate: deals.dealDate,
        status: deals.status,
        rejectionReason: deals.rejectionReason,
        createdBy: deals.createdBy,
        createdAt: deals.createdAt,
      })
      .from(deals)
      .leftJoin(vehicles, eq(deals.vehicleId, vehicles.id))
      .where(eq(deals.id, id));
    return deal;
  }

  async createDeal(data: InsertDeal): Promise<Deal> {
    const dealCount = await db.select({ count: sql<number>`count(*)` }).from(deals);
    const dealNumber = `DEAL-${String(Number(dealCount[0].count) + 1).padStart(6, '0')}`;

    const [deal] = await db
      .insert(deals)
      .values({
        ...data,
        dealNumber,
      })
      .returning();
    return deal;
  }

  async updateDealStatus(id: string, status: string, rejectionReason?: string): Promise<Deal> {
    const [deal] = await db
      .update(deals)
      .set({ status, rejectionReason })
      .where(eq(deals.id, id))
      .returning();
    return deal;
  }

  // Dashboard Stats
  async getDashboardStats(): Promise<any> {
    const activeDeals = await db.select({ count: sql<number>`count(*)` }).from(deals).where(eq(deals.status, 'pending'));
    const completedDeals = await db.select({ count: sql<number>`count(*)` }).from(deals).where(eq(deals.status, 'completed'));
    const rejectedDeals = await db.select({ count: sql<number>`count(*)` }).from(deals).where(eq(deals.status, 'rejected'));
    const activePOs = await db.select({ count: sql<number>`count(*)` }).from(purchaseOrders).where(eq(purchaseOrders.status, 'active'));

    const recentDeals = await db
      .select({
        id: deals.id,
        dealNumber: deals.dealNumber,
        dealType: deals.dealType,
        vehicleNumber: vehicles.vehicleNumber,
        dealDate: deals.dealDate,
        status: deals.status,
        createdBy: deals.createdBy,
      })
      .from(deals)
      .leftJoin(vehicles, eq(deals.vehicleId, vehicles.id))
      .orderBy(desc(deals.createdAt))
      .limit(5);

    return {
      activeDeals: Number(activeDeals[0].count),
      completedDeals: Number(completedDeals[0].count),
      rejectedDeals: Number(rejectedDeals[0].count),
      activePOs: Number(activePOs[0].count),
      pendingPayments: 0,
      pendingReceipts: 0,
      vehiclesInTransit: 0,
      pendingGrns: 0,
      recentDeals,
    };
  }

  // Transactions
  async createPurchaseTransaction(data: InsertPurchaseTransaction): Promise<PurchaseTransaction> {
    const [transaction] = await db.insert(purchaseTransactions).values(data).returning();
    return transaction;
  }

  async createSaleTransaction(data: InsertSaleTransaction): Promise<SaleTransaction> {
    const [transaction] = await db.insert(saleTransactions).values(data).returning();
    return transaction;
  }

  // PO Quantity Management
  async updatePOQuantity(poId: string, quantityUsed: string): Promise<void> {
    const [po] = await db.select().from(purchaseOrders).where(eq(purchaseOrders.id, poId));
    if (!po) {
      throw new Error("Purchase Order not found");
    }

    const newLeftQuantity = parseFloat(po.leftQuantity) - parseFloat(quantityUsed);
    const status = newLeftQuantity <= 0 ? 'closed' : 'active';

    await db
      .update(purchaseOrders)
      .set({
        leftQuantity: String(Math.max(0, newLeftQuantity)),
        status,
      })
      .where(eq(purchaseOrders.id, poId));
  }
}

export const storage = new DatabaseStorage();
