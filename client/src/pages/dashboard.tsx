import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, TrendingUp, TrendingDown, Truck, CheckCircle, XCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const kpis = [
    {
      title: "Active Deals",
      value: stats?.activeDeals || 0,
      icon: FileText,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      title: "Pending Payments",
      value: `₹${stats?.pendingPayments?.toLocaleString('en-IN') || 0}`,
      icon: TrendingDown,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Pending Receipts",
      value: `₹${stats?.pendingReceipts?.toLocaleString('en-IN') || 0}`,
      icon: TrendingUp,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      title: "Vehicles in Transit",
      value: stats?.vehiclesInTransit || 0,
      icon: Truck,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Completed Deals",
      value: stats?.completedDeals || 0,
      icon: CheckCircle,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      title: "Rejected Deals",
      value: stats?.rejectedDeals || 0,
      icon: XCircle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Pending GRNs",
      value: stats?.pendingGrns || 0,
      icon: Clock,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      title: "Active POs",
      value: stats?.activePOs || 0,
      icon: FileText,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ];

  const recentDeals = stats?.recentDeals || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-medium text-foreground" data-testid="text-dashboard-title">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          Welcome to ILAAGRI Commodity Trading ERP
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <Card key={kpi.title} className="hover-elevate" data-testid={`card-kpi-${kpi.title.toLowerCase().replace(/\s+/g, '-')}`}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {kpi.title}
              </CardTitle>
              <div className={`${kpi.bgColor} p-2 rounded-md`}>
                <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-semibold ${kpi.color}`} data-testid={`value-${kpi.title.toLowerCase().replace(/\s+/g, '-')}`}>
                {isLoading ? "..." : kpi.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-medium">Recent Deals</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-muted animate-pulse rounded-md" />
              ))}
            </div>
          ) : recentDeals.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No deals yet. Create your first deal to get started.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {recentDeals.map((deal: any) => (
                <div
                  key={deal.id}
                  className="flex items-center justify-between p-4 border border-border rounded-md hover-elevate"
                  data-testid={`deal-${deal.dealNumber}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono font-medium text-foreground" data-testid={`text-deal-number-${deal.dealNumber}`}>
                        {deal.dealNumber}
                      </span>
                      <Badge
                        variant={
                          deal.status === "completed"
                            ? "default"
                            : deal.status === "rejected"
                            ? "destructive"
                            : "secondary"
                        }
                        data-testid={`badge-status-${deal.dealNumber}`}
                      >
                        {deal.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{deal.dealType}</span>
                      <span>•</span>
                      <span>Vehicle: {deal.vehicleNumber}</span>
                      <span>•</span>
                      <span>{new Date(deal.dealDate).toLocaleDateString('en-IN')}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Created by</p>
                    <p className="font-medium text-foreground">{deal.createdBy}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
