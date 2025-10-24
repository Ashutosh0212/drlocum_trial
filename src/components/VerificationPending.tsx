import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Clock, Mail, Shield } from "lucide-react";

interface VerificationPendingProps {
  user: { name: string; email: string };
  onLogout: () => void;
}

export function VerificationPending({ user, onLogout }: VerificationPendingProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-primary" />
          </div>
          <CardTitle>Account Verification Pending</CardTitle>
          <CardDescription>
            Your account is currently under review by our admin team
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-muted/50 rounded-lg p-6 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-1">Check Your Email</h3>
                <p className="text-muted-foreground">
                  We've sent a confirmation email to <span className="text-foreground">{user.email}</span>. Please verify your email address.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-1">Document Verification</h3>
                <p className="text-muted-foreground">
                  Our admin team is reviewing your hospital credentials and documents. This typically takes 1-2 business days.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-1">What's Next?</h3>
                <p className="text-muted-foreground">
                  Once your account is verified, you'll receive an email notification and can access the full dashboard to start posting shifts.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-center text-sm text-muted-foreground">
              Need help? Contact our support team at support@drlocum.com
            </p>
            <Button variant="outline" className="w-full" onClick={onLogout}>
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
