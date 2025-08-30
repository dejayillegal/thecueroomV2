import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function DashboardPage() {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Welcome to thecueRoom AI</CardTitle>
          <CardDescription>Your toolkit for the modern electronic music artist.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            You're all set up. Use the navigation on the left to generate cover art, create memes, or catch up on the latest news.
          </p>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>AI Cover Art Generator</CardTitle>
                <CardDescription>Create stunning, unique cover art in seconds from a simple prompt.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/dashboard/cover-art">
                        Generate Art <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>AI Meme Generator</CardTitle>
                <CardDescription>Go viral with on-brand memes. Just provide a prompt and go.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Button asChild>
                    <Link href="/dashboard/meme-generator">
                        Create Meme <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
