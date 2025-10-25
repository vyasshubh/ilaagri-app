import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, FileText, Plus } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function DealsListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: deals = [], isLoading } = useQuery({
    queryKey: ["/api/deals"],
  });

  const filteredDeals = deals.filter((deal: any) =>
    deal.dealNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    deal.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    deal.createdBy.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground" data-testid="text-page-title">All Deals</h1>
          <p className="text-sm text-muted-foreground mt-2">View and manage all commodity trading deals</p>
        </div>
        <Link href="/deals/new">
          <Button data-testid="button-create-deal">
            <Plus className="h-4 w-4 mr-2" />
            Create Deal
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by deal number, vehicle, or created by..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
                data-testid="input-search-deals"
              />
            </div>
            <div className="text-sm text-muted-foreground">
              {filteredDeals.length} deal{filteredDeals.length !== 1 ? 's' : ''}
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
          ) : filteredDeals.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No deals found. Create your first deal to get started.</p>
              <Link href="/deals/new">
                <Button className="mt-4" data-testid="button-create-first-deal">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Deal
                </Button>
              </Link>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Deal Number</TableHead>
                    <TableHead>Deal Type</TableHead>
                    <TableHead>Vehicle</TableHead>
                    <TableHead>Has PO</TableHead>
                    <TableHead>Deal Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created By</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDeals.map((deal: any) => (
                    <TableRow key={deal.id} data-testid={`row-deal-${deal.id}`}>
                      <TableCell className="font-mono font-medium" data-testid={`text-deal-number-${deal.id}`}>
                        {deal.dealNumber}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{deal.dealType}</TableCell>
                      <TableCell className="font-mono">{deal.vehicleNumber || "-"}</TableCell>
                      <TableCell>
                        <Badge variant={deal.hasPo ? "default" : "secondary"}>
                          {deal.hasPo ? "Yes" : "No"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(deal.dealDate).toLocaleDateString('en-IN')}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            deal.status === "completed"
                              ? "default"
                              : deal.status === "rejected"
                              ? "destructive"
                              : "secondary"
                          }
                          data-testid={`badge-status-${deal.id}`}
                        >
                          {deal.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{deal.createdBy}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
