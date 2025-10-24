import { useState } from "react";
import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider, SidebarInset, SidebarTrigger } from "./ui/sidebar";
import { Building2, Briefcase, FileText, Clock, Star, FileCheck, Users, LayoutDashboard, LogOut } from "lucide-react";
import { Separator } from "./ui/separator";
import { DashboardOverview } from "./dashboard/DashboardOverview";
import { HospitalProfile } from "./dashboard/HospitalProfile";
import { JobsManagement } from "./dashboard/JobsManagement";
import { Applications } from "./dashboard/Applications";
import { ShiftsManagement } from "./dashboard/ShiftsManagement";
import { Feedback } from "./dashboard/Feedback";
import { Documents } from "./dashboard/Documents";
import { Contacts } from "./dashboard/Contacts";

interface DashboardProps {
  user: { name: string; email: string; role: string };
  onLogout: () => void;
}

type ViewType = "overview" | "profile" | "jobs" | "applications" | "shifts" | "feedback" | "documents" | "contacts";

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [currentView, setCurrentView] = useState<ViewType>("overview");

  const menuItems = [
    { id: "overview" as ViewType, label: "Dashboard", icon: LayoutDashboard },
    { id: "profile" as ViewType, label: "Hospital Profile", icon: Building2 },
    { id: "jobs" as ViewType, label: "Jobs Management", icon: Briefcase },
    { id: "applications" as ViewType, label: "Applications", icon: FileText },
    { id: "shifts" as ViewType, label: "Shifts", icon: Clock },
    { id: "feedback" as ViewType, label: "Feedback & Ratings", icon: Star },
    { id: "documents" as ViewType, label: "Documents", icon: FileCheck },
    { id: "contacts" as ViewType, label: "Contacts", icon: Users },
  ];

  const renderView = () => {
    switch (currentView) {
      case "overview":
        return <DashboardOverview />;
      case "profile":
        return <HospitalProfile />;
      case "jobs":
        return <JobsManagement />;
      case "applications":
        return <Applications />;
      case "shifts":
        return <ShiftsManagement />;
      case "feedback":
        return <Feedback />;
      case "documents":
        return <Documents />;
      case "contacts":
        return <Contacts />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar>
          <SidebarHeader className="border-b border-sidebar-border p-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
                <span className="text-sidebar-primary-foreground text-sm">Dr</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm">DrLocCum</span>
                <span className="text-xs text-sidebar-foreground/60">{user.name}</span>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => setCurrentView(item.id)}
                    isActive={currentView === item.id}
                    tooltip={item.label}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              
              <Separator className="my-4" />
              
              <SidebarMenuItem>
                <SidebarMenuButton onClick={onLogout} tooltip="Logout">
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>

        <SidebarInset className="flex-1">
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-6">
            <SidebarTrigger />
            <div className="flex-1" />
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground">{user.name.charAt(0)}</span>
              </div>
            </div>
          </header>
          
          <main className="flex-1 p-6">
            {renderView()}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
