import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Check, X, Eye, Star, Calendar, Clock, DollarSign } from "lucide-react";

export function Applications() {
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  const applications = [
    {
      id: 1,
      doctor: {
        name: "Dr. Sarah Johnson",
        specialty: "Cardiology",
        experience: "8 years",
        rating: 4.8,
        avatar: "SJ",
      },
      job: {
        title: "Night Shift - ICU",
        department: "ICU",
        date: "Oct 15, 2025",
        time: "8:00 PM - 6:00 AM",
        rate: "$450",
      },
      appliedDate: "2 hours ago",
      status: "pending",
      credentials: ["MD License", "Board Certified", "ACLS", "BLS"],
      previousShifts: 24,
    },
    {
      id: 2,
      doctor: {
        name: "Dr. Michael Chen",
        specialty: "Emergency Medicine",
        experience: "12 years",
        rating: 4.9,
        avatar: "MC",
      },
      job: {
        title: "Weekend ER Coverage",
        department: "Emergency",
        date: "Oct 16-17, 2025",
        time: "All Day",
        rate: "$600",
      },
      appliedDate: "4 hours ago",
      status: "pending",
      credentials: ["MD License", "EM Board Certified", "ATLS", "ACLS", "PALS"],
      previousShifts: 45,
    },
    {
      id: 3,
      doctor: {
        name: "Dr. Emily Rodriguez",
        specialty: "Pediatrics",
        experience: "6 years",
        rating: 4.7,
        avatar: "ER",
      },
      job: {
        title: "Day Shift - Pediatrics",
        department: "Pediatrics",
        date: "Oct 18, 2025",
        time: "8:00 AM - 4:00 PM",
        rate: "$400",
      },
      appliedDate: "5 hours ago",
      status: "approved",
      credentials: ["MD License", "Pediatrics Board Certified", "PALS", "NRP"],
      previousShifts: 18,
    },
    {
      id: 4,
      doctor: {
        name: "Dr. James Wilson",
        specialty: "General Surgery",
        experience: "15 years",
        rating: 4.9,
        avatar: "JW",
      },
      job: {
        title: "On-Call Surgeon",
        department: "Surgery",
        date: "Oct 20, 2025",
        time: "24 Hours",
        rate: "$800",
      },
      appliedDate: "1 day ago",
      status: "pending",
      credentials: ["MD License", "Surgery Board Certified", "ATLS", "ACLS"],
      previousShifts: 67,
    },
    {
      id: 5,
      doctor: {
        name: "Dr. Lisa Anderson",
        specialty: "Anesthesiology",
        experience: "10 years",
        rating: 4.6,
        avatar: "LA",
      },
      job: {
        title: "Evening Shift - Surgery",
        department: "Surgery",
        date: "Oct 19, 2025",
        time: "4:00 PM - 12:00 AM",
        rate: "$500",
      },
      appliedDate: "1 day ago",
      status: "rejected",
      credentials: ["MD License", "Anesthesia Board Certified", "ACLS"],
      previousShifts: 31,
    },
  ];

  const handleViewDetails = (application: any) => {
    setSelectedApplication(application);
    setShowDetailDialog(true);
  };

  const filterByStatus = (status: string) => {
    if (status === "all") return applications;
    return applications.filter((app) => app.status === status);
  };

  const ApplicationCard = ({ application }: { application: any }) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <Avatar className="w-12 h-12">
              <AvatarFallback>{application.doctor.avatar}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3>{application.doctor.name}</h3>
                  <p className="text-sm text-muted-foreground">{application.doctor.specialty}</p>
                </div>
                <Badge
                  variant={
                    application.status === "approved"
                      ? "default"
                      : application.status === "rejected"
                      ? "destructive"
                      : "secondary"
                  }
                >
                  {application.status}
                </Badge>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>{application.doctor.rating}</span>
                </div>
                <span>{application.doctor.experience} experience</span>
                <span>{application.previousShifts} shifts completed</span>
              </div>

              <div className="bg-muted/50 rounded-lg p-3 mb-3">
                <p className="text-sm mb-1">
                  <span className="text-muted-foreground">Applied for:</span> {application.job.title}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{application.job.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{application.job.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-3 h-3" />
                    <span>{application.job.rate}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap mb-3">
                {application.credentials.map((cred: string) => (
                  <Badge key={cred} variant="outline" className="text-xs">
                    {cred}
                  </Badge>
                ))}
              </div>

              <p className="text-xs text-muted-foreground">Applied {application.appliedDate}</p>
            </div>
          </div>
        </div>

        {application.status === "pending" && (
          <div className="flex gap-2 mt-4 pt-4 border-t">
            <Button size="sm" onClick={() => handleViewDetails(application)}>
              <Eye className="w-4 h-4 mr-2" />
              View Details
            </Button>
            <Button size="sm" variant="default">
              <Check className="w-4 h-4 mr-2" />
              Approve
            </Button>
            <Button size="sm" variant="destructive">
              <X className="w-4 h-4 mr-2" />
              Reject
            </Button>
          </div>
        )}

        {application.status !== "pending" && (
          <div className="flex gap-2 mt-4 pt-4 border-t">
            <Button size="sm" variant="outline" onClick={() => handleViewDetails(application)}>
              <Eye className="w-4 h-4 mr-2" />
              View Details
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1>Applications</h1>
        <p className="text-muted-foreground">Review and manage doctor applications</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{applications.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{filterByStatus("pending").length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{filterByStatus("approved").length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Rejected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{filterByStatus("rejected").length}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Applications</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {applications.map((app) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {filterByStatus("pending").map((app) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          {filterByStatus("approved").map((app) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          {filterByStatus("rejected").map((app) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </TabsContent>
      </Tabs>

      {selectedApplication && (
        <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Application Details</DialogTitle>
              <DialogDescription>
                Complete profile and credentials for {selectedApplication.doctor.name}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback>{selectedApplication.doctor.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <h3>{selectedApplication.doctor.name}</h3>
                  <p className="text-muted-foreground">{selectedApplication.doctor.specialty}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{selectedApplication.doctor.rating} rating</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4>Experience</h4>
                <p className="text-muted-foreground">{selectedApplication.doctor.experience} in {selectedApplication.doctor.specialty}</p>
                <p className="text-muted-foreground">Completed {selectedApplication.previousShifts} shifts on DrLocCum</p>
              </div>

              <div className="space-y-2">
                <h4>Credentials</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedApplication.credentials.map((cred: string) => (
                    <Badge key={cred} variant="secondary">
                      {cred}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4>Job Applied For</h4>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <p>{selectedApplication.job.title}</p>
                  <p className="text-sm text-muted-foreground">{selectedApplication.job.department}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span>{selectedApplication.job.date}</span>
                    <span>{selectedApplication.job.time}</span>
                    <span>{selectedApplication.job.rate}</span>
                  </div>
                </div>
              </div>

              {selectedApplication.status === "pending" && (
                <div className="flex gap-3 pt-4">
                  <Button onClick={() => setShowDetailDialog(false)}>
                    <Check className="w-4 h-4 mr-2" />
                    Approve Application
                  </Button>
                  <Button variant="destructive" onClick={() => setShowDetailDialog(false)}>
                    <X className="w-4 h-4 mr-2" />
                    Reject Application
                  </Button>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
