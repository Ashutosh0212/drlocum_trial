import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Plus, Mail, Phone, Edit, Trash2, Users } from "lucide-react";

export function Contacts() {
  const [showAddDialog, setShowAddDialog] = useState(false);

  const contacts = [
    {
      id: 1,
      name: "Dr. Robert Anderson",
      role: "Medical Director",
      department: "Administration",
      email: "r.anderson@citygeneralhospital.com",
      phone: "+1 (555) 123-4567",
      isPrimary: true,
      avatar: "RA",
    },
    {
      id: 2,
      name: "Sarah Mitchell",
      role: "HR Manager",
      department: "Human Resources",
      email: "s.mitchell@citygeneralhospital.com",
      phone: "+1 (555) 123-4568",
      isPrimary: true,
      avatar: "SM",
    },
    {
      id: 3,
      name: "Dr. Linda Chen",
      role: "Head of Emergency",
      department: "Emergency",
      email: "l.chen@citygeneralhospital.com",
      phone: "+1 (555) 123-4569",
      isPrimary: false,
      avatar: "LC",
    },
    {
      id: 4,
      name: "Dr. Marcus Johnson",
      role: "ICU Director",
      department: "ICU",
      email: "m.johnson@citygeneralhospital.com",
      phone: "+1 (555) 123-4570",
      isPrimary: false,
      avatar: "MJ",
    },
    {
      id: 5,
      name: "Dr. Patricia Williams",
      role: "Head of Pediatrics",
      department: "Pediatrics",
      email: "p.williams@citygeneralhospital.com",
      phone: "+1 (555) 123-4571",
      isPrimary: false,
      avatar: "PW",
    },
    {
      id: 6,
      name: "Michael Brown",
      role: "Operations Manager",
      department: "Operations",
      email: "m.brown@citygeneralhospital.com",
      phone: "+1 (555) 123-4572",
      isPrimary: false,
      avatar: "MB",
    },
    {
      id: 7,
      name: "Dr. Jennifer Davis",
      role: "Head of Surgery",
      department: "Surgery",
      email: "j.davis@citygeneralhospital.com",
      phone: "+1 (555) 123-4573",
      isPrimary: false,
      avatar: "JD",
    },
    {
      id: 8,
      name: "Emily Taylor",
      role: "Scheduling Coordinator",
      department: "Administration",
      email: "e.taylor@citygeneralhospital.com",
      phone: "+1 (555) 123-4574",
      isPrimary: false,
      avatar: "ET",
    },
  ];

  const departments = [
    { name: "Emergency", contacts: 1 },
    { name: "ICU", contacts: 1 },
    { name: "Pediatrics", contacts: 1 },
    { name: "Surgery", contacts: 1 },
    { name: "Cardiology", contacts: 0 },
    { name: "Radiology", contacts: 0 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Contacts Management</h1>
          <p className="text-muted-foreground">Manage hospital staff and department contacts</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Contact
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Contact</DialogTitle>
              <DialogDescription>Add a new staff member or department contact</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Full Name</Label>
                <Input id="contact-name" placeholder="Dr. John Smith" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" placeholder="e.g., Department Head, Manager" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Select>
                  <SelectTrigger id="department">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="icu">ICU</SelectItem>
                    <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="surgery">Surgery</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="administration">Administration</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" placeholder="email@hospital.com" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-phone">Phone</Label>
                <Input id="contact-phone" type="tel" placeholder="+1 (555) 123-4567" />
              </div>

              <div className="flex items-center space-x-2">
                <input type="checkbox" id="primary-contact" className="rounded border-border" />
                <label htmlFor="primary-contact" className="text-sm">
                  Set as primary contact for department
                </label>
              </div>

              <div className="flex gap-3">
                <Button onClick={() => setShowAddDialog(false)}>Add Contact</Button>
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>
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
            <CardTitle className="text-sm">Total Contacts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{contacts.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Primary Contacts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {contacts.filter((c) => c.isPrimary).length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Departments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{departments.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{contacts.length}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>All Contacts</CardTitle>
              <CardDescription>Hospital staff and department contacts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback>{contact.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium">{contact.name}</p>
                          {contact.isPrimary && (
                            <Badge variant="default" className="text-xs">
                              Primary
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{contact.role}</p>
                        <p className="text-sm text-muted-foreground">{contact.department}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            <span>{contact.email}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            <span>{contact.phone}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Primary Contacts</CardTitle>
              <CardDescription>Main point of contact for each area</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {contacts
                  .filter((c) => c.isPrimary)
                  .map((contact) => (
                    <div key={contact.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="text-sm">{contact.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{contact.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{contact.role}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Departments</CardTitle>
              <CardDescription>Contact coverage by department</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {departments.map((dept) => (
                  <div key={dept.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{dept.name}</span>
                    </div>
                    <Badge variant={dept.contacts > 0 ? "default" : "secondary"}>
                      {dept.contacts} {dept.contacts === 1 ? "contact" : "contacts"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
