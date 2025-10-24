import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Plus, Edit, Trash2, Eye } from "lucide-react";

export function JobsManagement() {
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const jobs = [
    {
      id: 1,
      title: "Night Shift - ICU",
      department: "ICU",
      type: "Night Shift",
      date: "Oct 15, 2025",
      time: "8:00 PM - 6:00 AM",
      rate: "$450",
      status: "active",
      applications: 12,
    },
    {
      id: 2,
      title: "Weekend ER Coverage",
      department: "Emergency",
      type: "Weekend",
      date: "Oct 16-17, 2025",
      time: "All Day",
      rate: "$600",
      status: "active",
      applications: 8,
    },
    {
      id: 3,
      title: "Day Shift - Pediatrics",
      department: "Pediatrics",
      type: "Day Shift",
      date: "Oct 18, 2025",
      time: "8:00 AM - 4:00 PM",
      rate: "$400",
      status: "filled",
      applications: 15,
    },
    {
      id: 4,
      title: "On-Call Surgeon",
      department: "Surgery",
      type: "On-Call",
      date: "Oct 20, 2025",
      time: "24 Hours",
      rate: "$800",
      status: "active",
      applications: 5,
    },
    {
      id: 5,
      title: "Evening Shift - Cardiology",
      department: "Cardiology",
      type: "Evening Shift",
      date: "Oct 22, 2025",
      time: "4:00 PM - 12:00 AM",
      rate: "$500",
      status: "draft",
      applications: 0,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Jobs Management</h1>
          <p className="text-muted-foreground">Create and manage shift postings</p>
        </div>
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Job
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Job Posting</DialogTitle>
              <DialogDescription>Fill in the details for the new shift posting</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="job-title">Job Title</Label>
                <Input id="job-title" placeholder="e.g., Night Shift - ICU" />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select>
                    <SelectTrigger id="department">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="emergency">Emergency</SelectItem>
                      <SelectItem value="icu">ICU</SelectItem>
                      <SelectItem value="cardiology">Cardiology</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics</SelectItem>
                      <SelectItem value="surgery">Surgery</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shift-type">Shift Type</Label>
                  <Select>
                    <SelectTrigger id="shift-type">
                      <SelectValue placeholder="Select shift type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="day">Day Shift</SelectItem>
                      <SelectItem value="night">Night Shift</SelectItem>
                      <SelectItem value="evening">Evening Shift</SelectItem>
                      <SelectItem value="weekend">Weekend</SelectItem>
                      <SelectItem value="on-call">On-Call</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input id="duration" placeholder="e.g., 8:00 AM - 4:00 PM" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="compensation">Compensation Rate</Label>
                <Input id="compensation" type="number" placeholder="450" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="requirements">Requirements</Label>
                <Textarea
                  id="requirements"
                  rows={4}
                  placeholder="List the qualifications, certifications, and experience required for this position..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  rows={4}
                  placeholder="Provide details about the shift, responsibilities, and expectations..."
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={() => setShowCreateDialog(false)}>Create Job</Button>
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Save as Draft
                </Button>
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Active Jobs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">18</div>
            <p className="text-xs text-muted-foreground mt-1">Currently posted</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Draft Jobs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">5</div>
            <p className="text-xs text-muted-foreground mt-1">Unpublished</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Filled Positions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">32</div>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">127</div>
            <p className="text-xs text-muted-foreground mt-1">Across all jobs</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Jobs</CardTitle>
          <CardDescription>View and manage all shift postings</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Applications</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job.id}>
                  <TableCell>
                    <div>
                      <p>{job.title}</p>
                      <p className="text-sm text-muted-foreground">{job.type}</p>
                    </div>
                  </TableCell>
                  <TableCell>{job.department}</TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{job.date}</p>
                      <p className="text-sm text-muted-foreground">{job.time}</p>
                    </div>
                  </TableCell>
                  <TableCell>{job.rate}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{job.applications}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        job.status === "active"
                          ? "default"
                          : job.status === "filled"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {job.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
