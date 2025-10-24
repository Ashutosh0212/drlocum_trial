import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Calendar, Clock, CheckCircle2, XCircle, DollarSign, AlertCircle } from "lucide-react";

export function ShiftsManagement() {
  const shifts = [
    {
      id: 1,
      doctor: { name: "Dr. Sarah Johnson", avatar: "SJ" },
      job: "Night Shift - ICU",
      department: "ICU",
      date: "Oct 15, 2025",
      time: "8:00 PM - 6:00 AM",
      status: "confirmed",
      checkIn: null,
      checkOut: null,
      payment: "$450",
      paymentStatus: "pending",
    },
    {
      id: 2,
      doctor: { name: "Dr. Michael Chen", avatar: "MC" },
      job: "Weekend ER Coverage",
      department: "Emergency",
      date: "Oct 13, 2025",
      time: "8:00 AM - 8:00 PM",
      status: "completed",
      checkIn: "7:55 AM",
      checkOut: "8:10 PM",
      payment: "$600",
      paymentStatus: "paid",
    },
    {
      id: 3,
      doctor: { name: "Dr. Emily Rodriguez", avatar: "ER" },
      job: "Day Shift - Pediatrics",
      department: "Pediatrics",
      date: "Oct 14, 2025",
      time: "8:00 AM - 4:00 PM",
      status: "in-progress",
      checkIn: "7:58 AM",
      checkOut: null,
      payment: "$400",
      paymentStatus: "pending",
    },
    {
      id: 4,
      doctor: { name: "Dr. James Wilson", avatar: "JW" },
      job: "On-Call Surgeon",
      department: "Surgery",
      date: "Oct 12, 2025",
      time: "24 Hours",
      status: "completed",
      checkIn: "8:00 AM",
      checkOut: "8:00 AM",
      payment: "$800",
      paymentStatus: "paid",
    },
    {
      id: 5,
      doctor: { name: "Dr. Lisa Anderson", avatar: "LA" },
      job: "Evening Shift - Surgery",
      department: "Surgery",
      date: "Oct 11, 2025",
      time: "4:00 PM - 12:00 AM",
      status: "no-show",
      checkIn: null,
      checkOut: null,
      payment: "$0",
      paymentStatus: "cancelled",
    },
  ];

  const filterByStatus = (status: string) => {
    if (status === "all") return shifts;
    return shifts.filter((shift) => shift.status === status);
  };

  const stats = {
    total: shifts.length,
    confirmed: filterByStatus("confirmed").length,
    inProgress: filterByStatus("in-progress").length,
    completed: filterByStatus("completed").length,
    noShow: filterByStatus("no-show").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Shifts Management</h1>
        <p className="text-muted-foreground">Track attendance, monitor completion, and manage payments</p>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total Shifts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Confirmed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">{stats.confirmed}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{stats.inProgress}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-600">{stats.completed}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">No Show</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600">{stats.noShow}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Shifts</TabsTrigger>
          <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>All Shifts</CardTitle>
              <CardDescription>Complete list of all shifts</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Job</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Check-In</TableHead>
                    <TableHead>Check-Out</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shifts.map((shift) => (
                    <TableRow key={shift.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="text-xs">{shift.doctor.avatar}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{shift.doctor.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{shift.job}</p>
                          <p className="text-xs text-muted-foreground">{shift.department}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="w-3 h-3" />
                          <span>{shift.date}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{shift.time}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {shift.checkIn ? (
                            <div className="flex items-center gap-1 text-green-600">
                              <CheckCircle2 className="w-3 h-3" />
                              {shift.checkIn}
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {shift.checkOut ? (
                            <div className="flex items-center gap-1 text-green-600">
                              <CheckCircle2 className="w-3 h-3" />
                              {shift.checkOut}
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            shift.status === "completed"
                              ? "default"
                              : shift.status === "in-progress"
                              ? "secondary"
                              : shift.status === "confirmed"
                              ? "outline"
                              : "destructive"
                          }
                        >
                          {shift.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{shift.payment}</p>
                          <Badge
                            variant={shift.paymentStatus === "paid" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {shift.paymentStatus}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="confirmed">
          <Card>
            <CardHeader>
              <CardTitle>Confirmed Shifts</CardTitle>
              <CardDescription>Upcoming shifts awaiting check-in</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filterByStatus("confirmed").map((shift) => (
                  <div key={shift.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback>{shift.doctor.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p>{shift.doctor.name}</p>
                        <p className="text-sm text-muted-foreground">{shift.job}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>{shift.date}</span>
                          <span>{shift.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{shift.status}</Badge>
                      <Button variant="outline" size="sm">
                        Track
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="in-progress">
          <Card>
            <CardHeader>
              <CardTitle>In Progress Shifts</CardTitle>
              <CardDescription>Currently active shifts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filterByStatus("in-progress").map((shift) => (
                  <div key={shift.id} className="flex items-center justify-between p-4 border rounded-lg bg-green-50">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback>{shift.doctor.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p>{shift.doctor.name}</p>
                        <p className="text-sm text-muted-foreground">{shift.job}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm">
                          <span className="text-green-600 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            Checked in at {shift.checkIn}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">In Progress</Badge>
                      <Button variant="outline" size="sm">
                        Monitor
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed">
          <Card>
            <CardHeader>
              <CardTitle>Completed Shifts</CardTitle>
              <CardDescription>Finished shifts and payment status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filterByStatus("completed").map((shift) => (
                  <div key={shift.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback>{shift.doctor.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p>{shift.doctor.name}</p>
                        <p className="text-sm text-muted-foreground">{shift.job}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>{shift.date}</span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            {shift.payment}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={shift.paymentStatus === "paid" ? "default" : "secondary"}>
                        {shift.paymentStatus}
                      </Badge>
                      <Button variant="outline" size="sm">
                        Review
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
