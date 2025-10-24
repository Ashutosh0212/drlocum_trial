import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Textarea } from "../ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Star, ThumbsUp, MessageSquare } from "lucide-react";

export function Feedback() {
  const [showFeedbackDialog, setShowFeedbackDialog] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      avatar: "SJ",
      specialty: "Cardiology",
      shiftsCompleted: 24,
      rating: 4.8,
      reviews: 18,
      lastShift: "Oct 13, 2025",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      avatar: "MC",
      specialty: "Emergency Medicine",
      shiftsCompleted: 45,
      rating: 4.9,
      reviews: 32,
      lastShift: "Oct 13, 2025",
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      avatar: "ER",
      specialty: "Pediatrics",
      shiftsCompleted: 18,
      rating: 4.7,
      reviews: 14,
      lastShift: "Oct 14, 2025",
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      avatar: "JW",
      specialty: "General Surgery",
      shiftsCompleted: 67,
      rating: 4.9,
      reviews: 51,
      lastShift: "Oct 12, 2025",
    },
  ];

  const recentFeedback = [
    {
      id: 1,
      doctor: { name: "Dr. Sarah Johnson", avatar: "SJ" },
      rating: 5,
      comment: "Excellent performance during the night shift. Very professional and handled emergencies efficiently.",
      date: "Oct 13, 2025",
      shift: "Night Shift - ICU",
      reviewer: "Dr. Smith (Supervisor)",
    },
    {
      id: 2,
      doctor: { name: "Dr. Michael Chen", avatar: "MC" },
      rating: 5,
      comment: "Outstanding doctor. Demonstrated excellent clinical skills and great bedside manner with patients.",
      date: "Oct 13, 2025",
      shift: "Weekend ER Coverage",
      reviewer: "Nurse Manager",
    },
    {
      id: 3,
      doctor: { name: "Dr. Emily Rodriguez", avatar: "ER" },
      rating: 4,
      comment: "Good work overall. Very caring with pediatric patients and their families.",
      date: "Oct 12, 2025",
      shift: "Day Shift - Pediatrics",
      reviewer: "Head of Pediatrics",
    },
  ];

  const handleLeaveFeedback = (doctor: any) => {
    setSelectedDoctor(doctor);
    setShowFeedbackDialog(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Feedback & Ratings</h1>
        <p className="text-muted-foreground">Rate doctors and manage reviews</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">115</div>
            <p className="text-xs text-muted-foreground mt-1">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Average Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl">4.8</div>
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Across all doctors</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Pending Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">7</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting feedback</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">5-Star Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">87</div>
            <p className="text-xs text-muted-foreground mt-1">76% of total</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Feedback</CardTitle>
            <CardDescription>Latest reviews submitted</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentFeedback.map((feedback) => (
                <div key={feedback.id} className="border-b border-border last:border-0 pb-4 last:pb-0">
                  <div className="flex items-start gap-3 mb-2">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="text-sm">{feedback.doctor.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <p className="font-medium text-sm">{feedback.doctor.name}</p>
                          <p className="text-xs text-muted-foreground">{feedback.shift}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < feedback.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{feedback.comment}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{feedback.reviewer}</span>
                        <span>{feedback.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pending Feedback</CardTitle>
            <CardDescription>Doctors awaiting your review</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {doctors.slice(0, 3).map((doctor) => (
                <div key={doctor.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{doctor.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{doctor.name}</p>
                      <p className="text-xs text-muted-foreground">Last shift: {doctor.lastShift}</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => handleLeaveFeedback(doctor)}>
                    Review
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Doctor Performance</CardTitle>
          <CardDescription>Overview of doctors who have worked at your facility</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback>{doctor.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{doctor.name}</p>
                    <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span>{doctor.shiftsCompleted} shifts completed</span>
                      <span>Last shift: {doctor.lastShift}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{doctor.rating}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{doctor.reviews} reviews</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleLeaveFeedback(doctor)}>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Leave Review
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={showFeedbackDialog} onOpenChange={setShowFeedbackDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Leave Feedback</DialogTitle>
            <DialogDescription>
              Rate and review {selectedDoctor?.name}'s performance
            </DialogDescription>
          </DialogHeader>
          {selectedDoctor && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback>{selectedDoctor.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedDoctor.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedDoctor.specialty}</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      className="hover:scale-110 transition-transform"
                    >
                      <Star className="w-8 h-8 text-gray-300 hover:text-yellow-400" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Comments</label>
                <Textarea
                  placeholder="Share your experience working with this doctor..."
                  rows={5}
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={() => setShowFeedbackDialog(false)}>Submit Feedback</Button>
                <Button variant="outline" onClick={() => setShowFeedbackDialog(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
