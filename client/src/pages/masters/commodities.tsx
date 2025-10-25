import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCommoditySchema, type InsertCommodity, type Commodity } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function CommoditiesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCommodity, setEditingCommodity] = useState<Commodity | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const { data: commodities = [], isLoading } = useQuery<Commodity[]>({ queryKey: ["/api/commodities"] });

  const form = useForm<InsertCommodity>({
    resolver: zodResolver(insertCommoditySchema),
    defaultValues: { name: "", description: "", baseUnit: "kgs" },
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertCommodity) => apiRequest("POST", "/api/commodities", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/commodities"] });
      setIsDialogOpen(false);
      form.reset();
      toast({ title: "Commodity created successfully" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: InsertCommodity }) => apiRequest("PATCH", `/api/commodities/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/commodities"] });
      setIsDialogOpen(false);
      setEditingCommodity(null);
      form.reset();
      toast({ title: "Commodity updated successfully" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/commodities/${id}`, {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/commodities"] });
      toast({ title: "Commodity deleted successfully" });
    },
  });

  const handleSubmit = (data: InsertCommodity) => {
    if (editingCommodity) {
      updateMutation.mutate({ id: editingCommodity.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const filteredCommodities = commodities.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground" data-testid="text-page-title">Commodities</h1>
          <p className="text-sm text-muted-foreground mt-2">Manage commodity types for trading</p>
        </div>
        <Button onClick={() => { setEditingCommodity(null); form.reset(); setIsDialogOpen(true); }} data-testid="button-add-commodity">
          <Plus className="h-4 w-4 mr-2" />Add Commodity
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search commodities..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-9" data-testid="input-search-commodities" />
            </div>
            <div className="text-sm text-muted-foreground">{filteredCommodities.length} commodit{filteredCommodities.length !== 1 ? 'ies' : 'y'}</div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">{[1, 2, 3].map((i) => <div key={i} className="h-16 bg-muted animate-pulse rounded-md" />)}</div>
          ) : filteredCommodities.length === 0 ? (
            <div className="text-center py-12"><p className="text-muted-foreground">No commodities found.</p></div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Base Unit</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCommodities.map((commodity) => (
                    <TableRow key={commodity.id} data-testid={`row-commodity-${commodity.id}`}>
                      <TableCell className="font-medium">{commodity.name}</TableCell>
                      <TableCell className="text-muted-foreground">{commodity.description || "-"}</TableCell>
                      <TableCell><span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-muted">{commodity.baseUnit}</span></TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => { setEditingCommodity(commodity); form.reset(commodity); setIsDialogOpen(true); }} data-testid={`button-edit-${commodity.id}`}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => { if (confirm("Delete this commodity?")) deleteMutation.mutate(commodity.id); }} data-testid={`button-delete-${commodity.id}`}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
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
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingCommodity ? "Edit Commodity" : "Add New Commodity"}</DialogTitle>
            <DialogDescription>{editingCommodity ? "Update commodity information" : "Add a new commodity to your master data"}</DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Commodity Name *</FormLabel>
                    <FormControl><Input {...field} placeholder="e.g., Wheat, Rice" data-testid="input-commodity-name" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="baseUnit" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Base Unit *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-base-unit">
                          <SelectValue placeholder="Select base unit" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="kgs">Kilograms (kgs)</SelectItem>
                        <SelectItem value="quintals">Quintals</SelectItem>
                        <SelectItem value="metric-tons">Metric Tons</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="description" render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Description</FormLabel>
                    <FormControl><Input {...field} value={field.value || ""} placeholder="Enter description" data-testid="input-description" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => { setIsDialogOpen(false); setEditingCommodity(null); form.reset(); }} data-testid="button-cancel">Cancel</Button>
                <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending} data-testid="button-submit">
                  {createMutation.isPending || updateMutation.isPending ? "Saving..." : editingCommodity ? "Update Commodity" : "Create Commodity"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
