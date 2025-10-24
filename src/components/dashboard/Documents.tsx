import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { FileCheck, FileX, Clock, Download, Eye, CheckCircle2, AlertCircle } from "lucide-react";

export function Documents() {
  const documents = [
    {
      id: 1,
      doctor: { name: "Dr. Sarah Johnson", avatar: "SJ" },
      type: "Medical License",
      number: "MD-2024-12345",
      issueDate: "Jan 15, 2024",
      expiryDate: "Jan 15, 2026",
      status: "verified",
      uploadDate: "Sep 10, 2025",
    },
    {
      id: 2,
      doctor: { name: "Dr. Sarah Johnson", avatar: "SJ" },
      type: "Board Certification",
      number: "BC-CARD-8765",
      issueDate: "Mar 20, 2023",
      expiryDate: "Mar 20, 2026",
      status: "verified",
      uploadDate: "Sep 10, 2025",
    },
    {
      id: 3,
      doctor: { name: "Dr. Michael Chen", avatar: "MC" },
      type: "Medical License",
      number: "MD-2024-67890",
      issueDate: "Feb 10, 2024",
      expiryDate: "Feb 10, 2026",
      status: "pending",
      uploadDate: "Oct 12, 2025",
    },
    {
      id: 4,
      doctor: { name: "Dr. Michael Chen", avatar: "MC" },
      type: "ACLS Certificate",
      number: "ACLS-2025-4321",
      issueDate: "Aug 5, 2025",
      expiryDate: "Aug 5, 2027",
      status: "pending",
      uploadDate: "Oct 12, 2025",
    },
    {
      id: 5,
      doctor: { name: "Dr. Emily Rodriguez", avatar: "ER" },
      type: "Medical License",
      number: "MD-2024-11223",
      issueDate: "Apr 1, 2024",
      expiryDate: "Jan 15, 2026",
      status: "expiring",
      uploadDate: "Aug 20, 2025",
    },
    {
      id: 6,
      doctor: { name: "Dr. James Wilson", avatar: "JW" },
      type: "Board Certification",
      number: "BC-SURG-9988",
      issueDate: "May 10, 2020",
      expiryDate: "Oct 1, 2025",
      status: "expired",
      uploadDate: "Jun 15, 2025",
    },
  ];

  const filterByStatus = (status: string) => {
    if (status === "all") return documents;
    return documents.filter((doc) => doc.status === status);
  };

  const stats = {
    total: documents.length,
    verified: filterByStatus("verified").length,
    pending: filterByStatus("pending").length,
    expiring: filterByStatus("expiring").length,
    expired: filterByStatus("expired").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Documents Verification</h1>
        <p className="text-muted-foreground">Verify credentials, track compliance, and manage renewals</p>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Verified</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{stats.verified}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">{stats.pending}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Expiring Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">{stats.expiring}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Expired</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600">{stats.expired}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Documents</TabsTrigger>
          <TabsTrigger value="pending">
            Pending Review ({stats.pending})
          </TabsTrigger>
          <TabsTrigger value="verified">Verified</TabsTrigger>
          <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
          <TabsTrigger value="expired">Expired</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>All Documents</CardTitle>
              <CardDescription>Complete list of all submitted documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {documents.map((doc) => (
                  <DocumentCard key={doc.id} document={doc} />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle>Pending Review</CardTitle>
              <CardDescription>Documents awaiting verification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filterByStatus("pending").map((doc) => (
                  <DocumentCard key={doc.id} document={doc} showActions />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verified">
          <Card>
            <CardHeader>
              <CardTitle>Verified Documents</CardTitle>
              <CardDescription>All approved and verified credentials</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filterByStatus("verified").map((doc) => (
                  <DocumentCard key={doc.id} document={doc} />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expiring">
          <Card>
            <CardHeader>
              <CardTitle>Expiring Soon</CardTitle>
              <CardDescription>Documents requiring renewal within 90 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filterByStatus("expiring").map((doc) => (
                  <DocumentCard key={doc.id} document={doc} />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expired">
          <Card>
            <CardHeader>
              <CardTitle>Expired Documents</CardTitle>
              <CardDescription>Documents that need immediate renewal</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filterByStatus("expired").map((doc) => (
                  <DocumentCard key={doc.id} document={doc} />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DocumentCard({ document, showActions = false }: { document: any; showActions?: boolean }) {
  const getStatusIcon = () => {
    switch (document.status) {
      case "verified":
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case "pending":
        return <Clock className="w-5 h-5 text-blue-600" />;
      case "expiring":
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      case "expired":
        return <FileX className="w-5 h-5 text-red-600" />;
      default:
        return <FileCheck className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg">
      <div className="flex items-center gap-4 flex-1">
        <Avatar className="w-10 h-10">
          <AvatarFallback className="text-sm">{document.doctor.avatar}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-1">
            <div>
              <p className="font-medium">{document.doctor.name}</p>
              <p className="text-sm text-muted-foreground">{document.type}</p>
            </div>
            {getStatusIcon()}
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground mt-2">
            <div>
              <span className="font-medium">Number:</span> {document.number}
            </div>
            <div>
              <span className="font-medium">Uploaded:</span> {document.uploadDate}
            </div>
            <div>
              <span className="font-medium">Issued:</span> {document.issueDate}
            </div>
            <div>
              <span className="font-medium">Expires:</span> {document.expiryDate}
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 ml-4">
        <Badge
          variant={
            document.status === "verified"
              ? "default"
              : document.status === "pending"
              ? "secondary"
              : document.status === "expiring"
              ? "outline"
              : "destructive"
          }
        >
          {document.status}
        </Badge>
        <Button variant="ghost" size="icon">
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon">
          <Download className="w-4 h-4" />
        </Button>
        {showActions && (
          <>
            <Button variant="outline" size="sm" className="text-green-600 border-green-600">
              Approve
            </Button>
            <Button variant="outline" size="sm" className="text-red-600 border-red-600">
              Reject
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
