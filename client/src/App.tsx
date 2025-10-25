import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import SuppliersPage from "@/pages/masters/suppliers";
import BuyersPage from "@/pages/masters/buyers";
import LocationsPage from "@/pages/masters/locations";
import CommoditiesPage from "@/pages/masters/commodities";
import VehiclesPage from "@/pages/masters/vehicles";
import PurchaseOrdersPage from "@/pages/purchase-orders";
import NewDealPage from "@/pages/deals/new-deal";
import DealsListPage from "@/pages/deals/deals-list";
import GRNPage from "@/pages/grn";
import RejectionsPage from "@/pages/rejections";
import InvoiceSearchPage from "@/pages/reports/invoice-search";
import PartyWiseReportsPage from "@/pages/reports/party-wise";
import VehicleWiseReportsPage from "@/pages/reports/vehicle-wise";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/masters/suppliers" component={SuppliersPage} />
      <Route path="/masters/buyers" component={BuyersPage} />
      <Route path="/masters/locations" component={LocationsPage} />
      <Route path="/masters/commodities" component={CommoditiesPage} />
      <Route path="/masters/vehicles" component={VehiclesPage} />
      <Route path="/purchase-orders" component={PurchaseOrdersPage} />
      <Route path="/deals/new" component={NewDealPage} />
      <Route path="/deals" component={DealsListPage} />
      <Route path="/grn" component={GRNPage} />
      <Route path="/rejections" component={RejectionsPage} />
      <Route path="/reports/invoice-search" component={InvoiceSearchPage} />
      <Route path="/reports/party-wise" component={PartyWiseReportsPage} />
      <Route path="/reports/vehicle-wise" component={VehicleWiseReportsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar />
              <div className="flex flex-col flex-1">
                <header className="flex items-center justify-between gap-4 p-4 border-b border-border bg-background sticky top-0 z-10">
                  <div className="flex items-center gap-2">
                    <SidebarTrigger data-testid="button-sidebar-toggle" />
                    <div className="hidden md:block">
                      <h2 className="text-sm font-medium text-foreground">ILAAGRI ENTERPRISES</h2>
                      <p className="text-xs text-muted-foreground">Commodity Trading ERP</p>
                    </div>
                  </div>
                  <ThemeToggle />
                </header>
                <main className="flex-1 overflow-auto p-6 md:p-8">
                  <Router />
                </main>
              </div>
            </div>
          </SidebarProvider>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
