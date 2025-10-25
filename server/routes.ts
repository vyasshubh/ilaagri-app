import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSupplierSchema, insertBuyerSchema, insertLocationSchema, insertCommoditySchema, insertVehicleSchema, insertPurchaseOrderSchema, insertDealSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Suppliers
  app.get("/api/suppliers", async (req, res) => {
    const suppliers = await storage.getSuppliers();
    res.json(suppliers);
  });

  app.get("/api/suppliers/:id", async (req, res) => {
    const supplier = await storage.getSupplier(req.params.id);
    if (!supplier) {
      return res.status(404).json({ error: "Supplier not found" });
    }
    res.json(supplier);
  });

  app.post("/api/suppliers", async (req, res) => {
    try {
      const data = insertSupplierSchema.parse(req.body);
      const supplier = await storage.createSupplier(data);
      res.json(supplier);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/suppliers/:id", async (req, res) => {
    try {
      const data = insertSupplierSchema.parse(req.body);
      const supplier = await storage.updateSupplier(req.params.id, data);
      res.json(supplier);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/suppliers/:id", async (req, res) => {
    await storage.deleteSupplier(req.params.id);
    res.json({ success: true });
  });

  // Buyers
  app.get("/api/buyers", async (req, res) => {
    const buyers = await storage.getBuyers();
    res.json(buyers);
  });

  app.get("/api/buyers/:id", async (req, res) => {
    const buyer = await storage.getBuyer(req.params.id);
    if (!buyer) {
      return res.status(404).json({ error: "Buyer not found" });
    }
    res.json(buyer);
  });

  app.post("/api/buyers", async (req, res) => {
    try {
      const data = insertBuyerSchema.parse(req.body);
      const buyer = await storage.createBuyer(data);
      res.json(buyer);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/buyers/:id", async (req, res) => {
    try {
      const data = insertBuyerSchema.parse(req.body);
      const buyer = await storage.updateBuyer(req.params.id, data);
      res.json(buyer);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/buyers/:id", async (req, res) => {
    await storage.deleteBuyer(req.params.id);
    res.json({ success: true });
  });

  // Locations
  app.get("/api/locations", async (req, res) => {
    const locations = await storage.getLocations();
    res.json(locations);
  });

  app.get("/api/locations/:id", async (req, res) => {
    const location = await storage.getLocation(req.params.id);
    if (!location) {
      return res.status(404).json({ error: "Location not found" });
    }
    res.json(location);
  });

  app.post("/api/locations", async (req, res) => {
    try {
      const data = insertLocationSchema.parse(req.body);
      const location = await storage.createLocation(data);
      res.json(location);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/locations/:id", async (req, res) => {
    try {
      const data = insertLocationSchema.parse(req.body);
      const location = await storage.updateLocation(req.params.id, data);
      res.json(location);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/locations/:id", async (req, res) => {
    await storage.deleteLocation(req.params.id);
    res.json({ success: true });
  });

  // Commodities
  app.get("/api/commodities", async (req, res) => {
    const commodities = await storage.getCommodities();
    res.json(commodities);
  });

  app.get("/api/commodities/:id", async (req, res) => {
    const commodity = await storage.getCommodity(req.params.id);
    if (!commodity) {
      return res.status(404).json({ error: "Commodity not found" });
    }
    res.json(commodity);
  });

  app.post("/api/commodities", async (req, res) => {
    try {
      const data = insertCommoditySchema.parse(req.body);
      const commodity = await storage.createCommodity(data);
      res.json(commodity);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/commodities/:id", async (req, res) => {
    try {
      const data = insertCommoditySchema.parse(req.body);
      const commodity = await storage.updateCommodity(req.params.id, data);
      res.json(commodity);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/commodities/:id", async (req, res) => {
    await storage.deleteCommodity(req.params.id);
    res.json({ success: true });
  });

  // Vehicles
  app.get("/api/vehicles", async (req, res) => {
    const vehicles = await storage.getVehicles();
    res.json(vehicles);
  });

  app.get("/api/vehicles/:id", async (req, res) => {
    const vehicle = await storage.getVehicle(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    res.json(vehicle);
  });

  app.post("/api/vehicles", async (req, res) => {
    try {
      const data = insertVehicleSchema.parse(req.body);
      const vehicle = await storage.createVehicle(data);
      res.json(vehicle);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/vehicles/:id", async (req, res) => {
    try {
      const data = insertVehicleSchema.parse(req.body);
      const vehicle = await storage.updateVehicle(req.params.id, data);
      res.json(vehicle);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/vehicles/:id", async (req, res) => {
    await storage.deleteVehicle(req.params.id);
    res.json({ success: true });
  });

  // Purchase Orders
  app.get("/api/purchase-orders", async (req, res) => {
    const pos = await storage.getPurchaseOrders();
    res.json(pos);
  });

  app.get("/api/purchase-orders/:id", async (req, res) => {
    const po = await storage.getPurchaseOrder(req.params.id);
    if (!po) {
      return res.status(404).json({ error: "Purchase Order not found" });
    }
    res.json(po);
  });

  app.post("/api/purchase-orders", async (req, res) => {
    try {
      const data = insertPurchaseOrderSchema.parse(req.body);
      const po = await storage.createPurchaseOrder(data);
      res.json(po);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/purchase-orders/:id", async (req, res) => {
    await storage.deletePurchaseOrder(req.params.id);
    res.json({ success: true });
  });

  // Deals
  app.get("/api/deals", async (req, res) => {
    const deals = await storage.getDeals();
    res.json(deals);
  });

  app.get("/api/deals/:id", async (req, res) => {
    const deal = await storage.getDeal(req.params.id);
    if (!deal) {
      return res.status(404).json({ error: "Deal not found" });
    }
    res.json(deal);
  });

  app.post("/api/deals", async (req, res) => {
    try {
      const data = insertDealSchema.parse(req.body);
      const deal = await storage.createDeal(data);
      res.json(deal);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/deals/:id/status", async (req, res) => {
    try {
      const { status, rejectionReason } = req.body;
      const deal = await storage.updateDealStatus(req.params.id, status, rejectionReason);
      res.json(deal);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Dashboard Stats
  app.get("/api/dashboard/stats", async (req, res) => {
    const stats = await storage.getDashboardStats();
    res.json(stats);
  });

  // Transactions
  app.post("/api/transactions/purchase", async (req, res) => {
    try {
      const transaction = await storage.createPurchaseTransaction(req.body);
      res.json(transaction);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/transactions/sale", async (req, res) => {
    try {
      const transaction = await storage.createSaleTransaction(req.body);
      res.json(transaction);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // PO Quantity Update
  app.post("/api/purchase-orders/update-quantity", async (req, res) => {
    try {
      const { poId, quantityUsed } = req.body;
      await storage.updatePOQuantity(poId, quantityUsed);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
