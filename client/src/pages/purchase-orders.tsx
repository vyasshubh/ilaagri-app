import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Search, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertPurchaseOrderSchema, type InsertPurchaseOrder, type PurchaseOrder } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const unitOptions = [
  { value: "kgs", label: "Kilograms (kgs)" },
  { value: "quintals", label: "Quintals" },
  { value: "metric-tons", label: "Metric Tons" },
];

export default function PurchaseOrdersPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPO, setEditingPO] = useState<PurchaseOrder | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const { data: purchaseOrders = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/purchase-orders"],
  });

  const { data: buyers = [] } = useQuery({ queryKey: ["/api/buyers"] });
  const { data: locations = [] } = useQuery({ queryKey: ["/api/locations"] });
  const { data: commodities = [] } = useQuery({ queryKey: ["/api/commodities"] });

  const form = useForm<InsertPurchaseOrder>({
    resolver: zodResolver(insertPurchaseOrderSchema),
    defaultValues: {
      poNumber: "",
      buyerId: "",
      poDate: new Date(),
      paymentTerms: 0,
      deliveryLocationId: "",
      commodityId: "",
      gstRate: "5",
      ratePerUnit: "0",
      unit: "kgs",
      quantity: "0",
      totalValue: "0",
      remarks: "",
      status: "active",
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertPurchaseOrder) => apiRequest("POST", "/api/purchase-orders", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/purchase-orders"] });
      setIsDialogOpen(false);
      form.reset();
      toast({ title: "Purchase Order created successfully" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/purchase-orders/${id}`, {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/purchase-orders"] });
      toast({ title: "Purchase Order deleted successfully" });
    },
  });

  const handleSubmit = (data: InsertPurchaseOrder) => {
    createMutation.mutate(data);
  };

  const filteredPOs = purchaseOrders.filter((po) =>
    po.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    po.buyerName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground" data-testid="text-page-title">
            Purchase Orders
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Manage purchase orders with buyers
          </p>
        </div>
        <Button onClick={() => { setEditingPO(null); form.reset(); setIsDialogOpen(true); }} data-testid="button-add-po">
          <Plus className="h-4 w-4 mr-2" />
          New PO
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by PO number or buyer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
                data-testid="input-search-pos"
              />
            </div>
            <div className="text-sm text-muted-foreground">
              {filteredPOs.length} PO{filteredPOs.length !== 1 ? 's' : ''}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-20 bg-muted animate-pulse rounded-md" />
              ))}
            </div>
          ) : filteredPOs.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No purchase orders found.</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PO Number</TableHead>
                    <TableHead>Buyer</TableHead>
                    <TableHead>Commodity</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Left Qty</TableHead>
                    <TableHead>Rate</TableHead>
                    <TableHead>Total Value</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPOs.map((po) => (
                    <TableRow key={po.id} data-testid={`row-po-${po.id}`}>
                      <TableCell className="font-mono font-medium">{po.poNumber}</TableCell>
                      <TableCell className="text-muted-foreground">{po.buyerName}</TableCell>
                      <TableCell>{po.commodityName}</TableCell>
                      <TableCell className="font-mono">
                        {parseFloat(po.quantity).toLocaleString()} {po.unit}
                      </TableCell>
                      <TableCell className="font-mono">
                        {parseFloat(po.leftQuantity).toLocaleString()} {po.unit}
                      </TableCell>
                      <TableCell className="font-mono">₹{parseFloat(po.ratePerUnit).toLocaleString('en-IN')}</TableCell>
                      <TableCell className="font-mono font-medium">
                        ₹{parseFloat(po.totalValue).toLocaleString('en-IN')}
                      </TableCell>
                      <TableCell>
                        <Badge variant={po.status === "active" ? "default" : "secondary"}>
                          {po.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => { if (confirm("Delete this PO?")) deleteMutation.mutate(po.id); }}
                          data-testid={`button-delete-${po.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Purchase Order</DialogTitle>
            <DialogDescription>Add a new PO for future reference and deal linking</DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField control={form.control} name="poNumber" render={({ field }) => (
                  <FormItem>
                    <FormLabel>PO Number *</FormLabel>
                    <FormControl><Input {...field} placeholder="PO-001" className="font-mono" data-testid="input-po-number" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="buyerId" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Buyer *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-buyer">
                          <SelectValue placeholder="Select buyer" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {buyers.map((buyer: any) => (
                          <SelectItem key={buyer.id} value={buyer.id}>{buyer.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="poDate" render={({ field }) => (
                  <FormItem>
                    <FormLabel>PO Date *</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        value={field.value instanceof Date ? field.value.toISOString().split('T')[0] : field.value}
                        onChange={(e) => field.onChange(new Date(e.target.value))}
                        data-testid="input-po-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="commodityId" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Commodity *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-commodity">
                          <SelectValue placeholder="Select commodity" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {commodities.map((commodity: any) => (
                          <SelectItem key={commodity.id} value={commodity.id}>{commodity.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="deliveryLocationId" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Delivery Location</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value || ""}>
                      <FormControl>
                        <SelectTrigger data-testid="select-location">
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {locations.map((location: any) => (
                          <SelectItem key={location.id} value={location.id}>{location.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="paymentTerms" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Payment Terms (Days)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} onChange={(e) => field.onChange(parseInt(e.target.value) || 0)} value={field.value || 0} data-testid="input-payment-terms" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="unit" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unit *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-unit">
                          <SelectValue placeholder="Select unit" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {unitOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="quantity" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quantity *</FormLabel>
                    <FormControl><Input {...field} type="number" step="0.01" placeholder="0" data-testid="input-quantity" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="ratePerUnit" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rate per Unit *</FormLabel>
                    <FormControl><Input {...field} type="number" step="0.01" placeholder="0" data-testid="input-rate" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="gstRate" render={({ field }) => (
                  <FormItem>
                    <FormLabel>GST Rate (%) *</FormLabel>
                    <FormControl><Input {...field} type="number" step="0.01" placeholder="5" data-testid="input-gst-rate" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="totalValue" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Total Value *</FormLabel>
                    <FormControl><Input {...field} type="number" step="0.01" placeholder="0" data-testid="input-total-value" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="remarks" render={({ field }) => (
                  <FormItem className="md:col-span-3">
                    <FormLabel>Remarks</FormLabel>
                    <FormControl><Input {...field} value={field.value || ""} placeholder="Additional notes" data-testid="input-remarks" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => { setIsDialogOpen(false); form.reset(); }} data-testid="button-cancel">Cancel</Button>
                <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit">
                  {createMutation.isPending ? "Creating..." : "Create PO"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
