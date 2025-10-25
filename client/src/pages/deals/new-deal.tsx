import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

const dealFormSchema = z.object({
  dealType: z.enum(["Direct Deal", "Bill Discounter"]),
  hasPo: z.enum(["yes", "no"]),
  poId: z.string().optional(),
  vehicleId: z.string().min(1, "Vehicle is required"),
  createdBy: z.string().min(1, "Marketing person name is required"),
  dealDate: z.date(),
  supplierId: z.string().optional(),
  commodityId: z.string().optional(),
  bags: z.number().optional(),
  unit: z.string().optional(),
  ratePerUnit: z.string().optional(),
  quantity: z.string().optional(),
  gstRate: z.string().optional(),
  totalValue: z.string().optional(),
  buyerId: z.string().min(1, "Ultimate buyer is required"),
  saleRatePerUnit: z.string().min(1, "Sale rate is required"),
  saleQuantity: z.string().min(1, "Sale quantity is required"),
  saleBags: z.number().optional(),
});

type DealFormData = z.infer<typeof dealFormSchema>;

export default function NewDealPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const form = useForm<DealFormData>({
    resolver: zodResolver(dealFormSchema),
    defaultValues: {
      dealType: "Direct Deal",
      hasPo: "no",
      dealDate: new Date(),
      createdBy: "",
      vehicleId: "",
      buyerId: "",
      saleRatePerUnit: "",
      saleQuantity: "",
    },
  });

  const dealType = form.watch("dealType");
  const hasPO = form.watch("hasPo");
  const selectedPO = form.watch("poId");

  const { data: purchaseOrders = [] } = useQuery({ queryKey: ["/api/purchase-orders"] });
  const { data: suppliers = [] } = useQuery({ queryKey: ["/api/suppliers"] });
  const { data: buyers = [] } = useQuery({ queryKey: ["/api/buyers"] });
  const { data: vehicles = [] } = useQuery({ queryKey: ["/api/vehicles"] });
  const { data: commodities = [] } = useQuery({ queryKey: ["/api/commodities"] });

  const createDealMutation = useMutation({
    mutationFn: async (data: any) => {
      const deal = await apiRequest("POST", "/api/deals", {
        dealType: data.dealType,
        hasPo: data.hasPo === "yes",
        poId: data.hasPo === "yes" ? data.poId : null,
        vehicleId: data.vehicleId,
        dealDate: data.dealDate,
        createdBy: data.createdBy,
        status: "pending",
      });

      if (data.hasPo === "no" && data.supplierId && data.commodityId) {
        await apiRequest("POST", "/api/transactions/purchase", {
          dealId: deal.id,
          supplierId: data.supplierId,
          commodityId: data.commodityId,
          bags: data.bags || null,
          ratePerUnit: data.ratePerUnit,
          unit: data.unit,
          quantity: data.quantity,
          gstRate: data.gstRate,
          totalValue: data.totalValue,
          purchaseDate: data.dealDate,
        });
      }

      await apiRequest("POST", "/api/transactions/sale", {
        dealId: deal.id,
        buyerId: data.buyerId,
        commodityId: data.hasPo === "yes" && selectedPO ? purchaseOrders.find((p: any) => p.id === selectedPO)?.commodityId : data.commodityId,
        bags: data.saleBags || null,
        ratePerUnit: data.saleRatePerUnit,
        unit: data.unit || (selectedPO ? purchaseOrders.find((p: any) => p.id === selectedPO)?.unit : "kgs"),
        quantity: data.saleQuantity,
        gstRate: data.gstRate || "5",
        totalValue: String(parseFloat(data.saleRatePerUnit) * parseFloat(data.saleQuantity)),
        saleDate: data.dealDate,
      });

      if (data.hasPo === "yes" && data.poId) {
        await apiRequest("POST", "/api/purchase-orders/update-quantity", {
          poId: data.poId,
          quantityUsed: data.saleQuantity,
        });
      }

      return deal;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deals"] });
      queryClient.invalidateQueries({ queryKey: ["/api/purchase-orders"] });
      toast({ title: "Deal created successfully!" });
      setLocation("/deals");
    },
    onError: (error: any) => {
      toast({ title: "Failed to create deal", description: error.message, variant: "destructive" });
    },
  });

  const onSubmit = (data: DealFormData) => {
    createDealMutation.mutate(data);
  };

  const activePOs = purchaseOrders.filter((po: any) => parseFloat(po.leftQuantity) > 0);
  const selectedPOData = activePOs.find((p: any) => p.id === selectedPO);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-medium text-foreground" data-testid="text-page-title">Create New Deal</h1>
        <p className="text-sm text-muted-foreground mt-2">Follow the wizard to create a new commodity trading deal</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Step 1: Deal Type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField control={form.control} name="dealType" render={({ field }) => (
                <FormItem>
                  <FormLabel>Select Deal Type *</FormLabel>
                  <FormControl>
                    <RadioGroup value={field.value} onValueChange={field.onChange} data-testid="radio-deal-type">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Direct Deal" id="direct" />
                        <Label htmlFor="direct">Direct Deal</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Bill Discounter" id="bill" />
                        <Label htmlFor="bill">Bill Discounter</Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <Separator />

              <FormField control={form.control} name="hasPo" render={({ field }) => (
                <FormItem>
                  <FormLabel>Do you have a Purchase Order? *</FormLabel>
                  <FormControl>
                    <RadioGroup value={field.value} onValueChange={field.onChange} data-testid="radio-has-po">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="po-yes" />
                        <Label htmlFor="po-yes">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="po-no" />
                        <Label htmlFor="po-no">No</Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              {hasPO === "yes" && (
                <FormField control={form.control} name="poId" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Select Purchase Order *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value} data-testid="select-po">
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose PO..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {activePOs.map((po: any) => (
                          <SelectItem key={po.id} value={po.id}>
                            {po.poNumber} - {po.buyerName} - Left: {parseFloat(po.leftQuantity).toLocaleString()} {po.unit}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
              )}

              {selectedPOData && (
                <Card className="border-chart-1">
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">PO Number</p>
                        <p className="font-mono font-medium">{selectedPOData.poNumber}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Buyer</p>
                        <p className="font-medium">{selectedPOData.buyerName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Commodity</p>
                        <p className="font-medium">{selectedPOData.commodityName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Left Quantity</p>
                        <p className="font-mono font-medium">{parseFloat(selectedPOData.leftQuantity).toLocaleString()} {selectedPOData.unit}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Step 2: Transaction Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <FormField control={form.control} name="createdBy" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Marketing Person *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter name" data-testid="input-marketing-person" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="vehicleId" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vehicle Number *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value} data-testid="select-vehicle">
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select vehicle" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {vehicles.map((vehicle: any) => (
                          <SelectItem key={vehicle.id} value={vehicle.id}>{vehicle.vehicleNumber}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="dealDate" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deal Date *</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        value={field.value instanceof Date ? field.value.toISOString().split('T')[0] : field.value}
                        onChange={(e) => field.onChange(new Date(e.target.value))}
                        data-testid="input-deal-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>

              <Separator />

              {dealType === "Direct Deal" && hasPO === "no" && (
                <>
                  <div>
                    <h3 className="text-lg font-medium mb-4">Supplier Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <FormField control={form.control} name="supplierId" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Supplier *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value} data-testid="select-supplier">
                            <FormControl>
                              <SelectTrigger><SelectValue placeholder="Select supplier" /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {suppliers.map((s: any) => (
                                <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="commodityId" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Commodity *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value} data-testid="select-commodity">
                            <FormControl>
                              <SelectTrigger><SelectValue placeholder="Select commodity" /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {commodities.map((c: any) => (
                                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="bags" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bags</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} value={field.value || ""} onChange={(e) => field.onChange(parseInt(e.target.value) || undefined)} placeholder="Number of bags" data-testid="input-bags" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="unit" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Unit *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value} data-testid="select-unit">
                            <FormControl>
                              <SelectTrigger><SelectValue placeholder="Select unit" /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="kgs">Kilograms</SelectItem>
                              <SelectItem value="quintals">Quintals</SelectItem>
                              <SelectItem value="metric-tons">Metric Tons</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="ratePerUnit" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Rate per Unit *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" step="0.01" placeholder="0.00" data-testid="input-rate" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="quantity" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Quantity *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" step="0.01" placeholder="0.00" data-testid="input-quantity" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="gstRate" render={({ field }) => (
                        <FormItem>
                          <FormLabel>GST Rate (%) *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" step="0.01" defaultValue="5" data-testid="input-gst" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="totalValue" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Total Value *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" step="0.01" placeholder="0.00" data-testid="input-total-value" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>
                  <Separator />
                </>
              )}

              <div>
                <h3 className="text-lg font-medium mb-4">Ultimate Buyer Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <FormField control={form.control} name="buyerId" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ultimate Buyer *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value} data-testid="select-ultimate-buyer">
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select buyer" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {buyers.map((b: any) => (
                            <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="saleRatePerUnit" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sale Rate per Unit *</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" step="0.01" placeholder="0.00" data-testid="input-sale-rate" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="saleQuantity" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sale Quantity *</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" step="0.01" placeholder="0.00" data-testid="input-sale-quantity" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => setLocation("/deals")} data-testid="button-cancel">Cancel</Button>
            <Button type="submit" disabled={createDealMutation.isPending} data-testid="button-submit-deal">
              {createDealMutation.isPending ? "Creating..." : "Create Deal"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
