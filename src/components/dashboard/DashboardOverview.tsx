import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Briefcase, Users, Clock, DollarSign, TrendingUp, AlertCircle } from "lucide-react";
import { Badge } from "../ui/badge";

export function DashboardOverview() {
  const metrics = [
    {
      title: "Active Jobs",
      value: "24",
      change: "+12%",
      icon: Briefcase,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Pending Applications",
      value: "47",
      change: "+8%",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Shifts This Week",
      value: "156",
      change: "+23%",
      icon: Clock,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Total Earnings",
      value: "$45,200",
      change: "+18%",
      icon: DollarSign,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  const recentApplications = [
    { id: 1, doctor: "Dr. Sarah Johnson", specialty: "Cardiology", job: "Night Shift - ICU", status: "pending", date: "2 hours ago" },
    { id: 2, doctor: "Dr. Michael Chen", specialty: "Emergency Medicine", job: "Weekend ER Coverage", status: "pending", date: "4 hours ago" },
    { id: 3, doctor: "Dr. Emily Rodriguez", specialty: "Pediatrics", job: "Day Shift - Pediatrics", status: "approved", date: "5 hours ago" },
    { id: 4, doctor: "Dr. James Wilson", specialty: "General Surgery", job: "On-Call Surgeon", status: "pending", date: "1 day ago" },
  ];

  const upcomingShifts = [
    { id: 1, doctor: "Dr. Sarah Johnson", department: "ICU", time: "Tomorrow, 8:00 AM - 4:00 PM", status: "confirmed" },
    { id: 2, doctor: "Dr. Michael Chen", department: "Emergency", time: "Tomorrow, 6:00 PM - 2:00 AM", status: "confirmed" },
    { id: 3, doctor: "Dr. Emily Rodriguez", department: "Pediatrics", time: "Oct 14, 9:00 AM - 5:00 PM", status: "confirmed" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1>Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">{metric.title}</CardTitle>
              <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                <metric.icon className={`h-4 w-4 ${metric.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{metric.value}</div>
              <div className="flex items-center text-xs text-muted-foreground mt-1">
                <TrendingUp className="w-3 h-3 mr-1 text-green-600" />
                <span className="text-green-600">{metric.change}</span>
                <span className="ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Applications and Upcoming Shifts */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>Latest doctor applications for your posted jobs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentApplications.map((app) => (
                <div key={app.id} className="flex items-start justify-between border-b border-border last:border-0 pb-4 last:pb-0">
                  <div className="space-y-1">
                    <p className="font-medium">{app.doctor}</p>
                    <p className="text-sm text-muted-foreground">{app.specialty}</p>
                    <p className="text-sm text-muted-foreground">{app.job}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant={app.status === "approved" ? "default" : "secondary"}>
                      {app.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{app.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Shifts</CardTitle>
            <CardDescription>Confirmed shifts for the next few days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingShifts.map((shift) => (
                <div key={shift.id} className="flex items-start justify-between border-b border-border last:border-0 pb-4 last:pb-0">
                  <div className="space-y-1">
                    <p className="font-medium">{shift.doctor}</p>
                    <p className="text-sm text-muted-foreground">{shift.department}</p>
                    <p className="text-sm text-muted-foreground">{shift.time}</p>
                  </div>
                  <Badge variant="default">{shift.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      <Card className="border-orange-200 bg-orange-50/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            <CardTitle>Pending Actions</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-600 rounded-full" />
              <span>5 documents pending verification</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-600 rounded-full" />
              <span>12 applications require review</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-600 rounded-full" />
              <span>3 shifts awaiting confirmation</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
