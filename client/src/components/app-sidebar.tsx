import {
  LayoutDashboard,
  FileText,
  Users,
  Building2,
  MapPin,
  Package,
  Truck,
  FileCheck,
  ShoppingCart,
  XCircle,
  Search,
  BarChart3,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "wouter";

const masterItems = [
  { title: "Suppliers", url: "/masters/suppliers", icon: Users },
  { title: "Buyers", url: "/masters/buyers", icon: Building2 },
  { title: "Locations", url: "/masters/locations", icon: MapPin },
  { title: "Commodities", url: "/masters/commodities", icon: Package },
  { title: "Vehicles", url: "/masters/vehicles", icon: Truck },
];

const dealItems = [
  { title: "Purchase Orders", url: "/purchase-orders", icon: FileText },
  { title: "Create Deal", url: "/deals/new", icon: ShoppingCart },
  { title: "All Deals", url: "/deals", icon: FileCheck },
  { title: "GRN Management", url: "/grn", icon: FileCheck },
  { title: "Rejection Tracking", url: "/rejections", icon: XCircle },
];

const reportItems = [
  { title: "Invoice Search", url: "/reports/invoice-search", icon: Search },
  { title: "Party Reports", url: "/reports/party-wise", icon: BarChart3 },
  { title: "Vehicle Reports", url: "/reports/vehicle-wise", icon: BarChart3 },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md bg-primary flex items-center justify-center">
            <Package className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-sidebar-foreground">ILAAGRI</h2>
            <p className="text-xs text-muted-foreground">Commodity Trading ERP</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === "/"}>
                  <Link href="/" data-testid="link-dashboard">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Master Data</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {masterItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Deals & Transactions</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {dealItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Reports</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {reportItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-muted-foreground text-center">
          © 2025 ILAAGRI Enterprises
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
