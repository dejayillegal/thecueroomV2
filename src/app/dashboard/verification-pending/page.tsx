import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/logo";
import { Clock } from "lucide-react";
import Link from "next/link";

export default function VerificationPendingPage() {
    return (
        <div className="flex min-h-[80vh] items-center justify-center bg-background p-4">
            <Card className="mx-auto w-full max-w-lg text-center">
                <CardHeader>
                    <Clock className="mx-auto h-12 w-12 text-primary" />
                    <CardTitle className="mt-4 font-headline text-2xl">Verification Pending</CardTitle>
                    <CardDescription>
                        Your application is currently under review.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Our team (and our AI assistant) is reviewing the social links you submitted.
                        This usually takes 24-48 hours. You will receive an email once your account is approved.
                    </p>
                    <Button asChild variant="outline" className="mt-6">
                        <Link href="/login">Return to Login</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
