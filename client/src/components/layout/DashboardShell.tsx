import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Server, 
  Activity, 
  Settings, 
  Bell, 
  Search,
  Menu,
  Terminal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useLanguage } from "@/hooks/use-language";

interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const [location] = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { icon: LayoutDashboard, label: t("overview"), href: "/" },
    { icon: Activity, label: t("metrics"), href: "/metrics" },
    { icon: Server, label: t("services"), href: "/services" },
    { icon: Terminal, label: t("logs"), href: "/logs" },
    { icon: Bell, label: t("alerts"), href: "/alerts" },
    { icon: Settings, label: t("settings"), href: "/settings" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row bg-grid-pattern">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-16 lg:w-64 flex-col border-r border-border bg-sidebar/95 backdrop-blur supports-[backdrop-filter]:bg-sidebar/60 h-screen sticky top-0 z-20">
        <div className="h-14 flex items-center justify-center lg:justify-start lg:px-6 border-b border-border">
          <div className="h-6 w-6 bg-primary rounded-sm mr-0 lg:mr-2 flex items-center justify-center shadow-[0_0_10px_hsl(var(--primary))]">
            <span className="text-[10px] font-bold text-primary-foreground">OP</span>
          </div>
          <span className="font-mono font-bold hidden lg:inline-block tracking-tight">OpsCenter</span>
        </div>

        <nav className="flex-1 py-4 flex flex-col gap-1 px-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all cursor-pointer group ${
                  location === item.href
                    ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_-5px_hsl(var(--primary))]"
                    : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
                }`}
              >
                <item.icon className={`h-4 w-4 ${location === item.href ? "animate-pulse" : ""}`} />
                <span className="hidden lg:block text-sm font-medium">{item.label}</span>
                {location === item.href && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary hidden lg:block shadow-[0_0_5px_hsl(var(--primary))]" />
                )}
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-2">
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center border border-border">
              <span className="text-xs font-medium">AD</span>
            </div>
            <div className="hidden lg:block overflow-hidden">
              <p className="text-sm font-medium truncate">Admin User</p>
              <p className="text-xs text-muted-foreground truncate">admin@ops.io</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header & Main Content */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        <header className="h-14 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-10 flex items-center px-4 justify-between gap-4">
          <div className="flex items-center gap-2 md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-ml-2">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0 bg-sidebar border-r border-border">
                <div className="h-14 flex items-center px-6 border-b border-border">
                  <span className="font-mono font-bold">OpsCenter</span>
                </div>
                <nav className="flex-1 py-4 flex flex-col gap-1 px-2">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                      <div
                        className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors cursor-pointer ${
                          location === item.href
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
                        }`}
                      >
                        <item.icon className="h-4 w-4" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            <span className="font-mono font-bold text-sm">OpsCenter</span>
          </div>

          <div className="hidden md:flex items-center text-sm text-muted-foreground">
            <span className="px-2 hover:text-foreground cursor-pointer transition-colors">{t("dashboards")}</span>
            <span className="text-border">/</span>
            <span className="px-2 text-foreground font-medium flex items-center gap-2">
              {t("systemOverview")}
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_5px_#10b981]"></span>
            </span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <div className="relative hidden sm:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder={t("searchPlaceholder")}
                className="h-9 w-64 rounded-md border border-input bg-background/50 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all placeholder:text-muted-foreground/50"
              />
            </div>
            
            <div className="flex items-center border border-input rounded-md h-9 bg-background/50 overflow-hidden">
              <Button variant="ghost" size="sm" className="h-full rounded-none px-3 text-xs font-mono border-r border-input hover:bg-muted hover:text-foreground">1H</Button>
              <Button variant="ghost" size="sm" className="h-full rounded-none px-3 text-xs font-mono border-r border-input bg-primary/10 text-primary font-bold">6H</Button>
              <Button variant="ghost" size="sm" className="h-full rounded-none px-3 text-xs font-mono border-r border-input hover:bg-muted hover:text-foreground">24H</Button>
              <Button variant="ghost" size="sm" className="h-full rounded-none px-3 text-xs font-mono hover:bg-muted hover:text-foreground">7D</Button>
            </div>

            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative">
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border border-background"></span>
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <div className="max-w-[1600px] mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
