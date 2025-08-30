import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const gigs = [
    { name: "Boiler Room: Bangalore", venue: "The Lalit Ashok", date: "Oct 12" },
    { name: "SteppinOut Night Market", venue: "JW Marriott", date: "Oct 18" },
    { name: "Sunburn Festival", venue: "Goa", date: "Dec 28" },
]

export default function GigRadar() {
    return (
        <Card>
            <CardHeader className="px-7">
                <CardTitle>Gig Radar</CardTitle>
                <CardDescription>Upcoming electronic music events in Bangalore.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-4">
                    {gigs.map((gig, index) => (
                        <div key={index} className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">{gig.name}</p>
                                <p className="text-sm text-muted-foreground">{gig.venue}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-mono text-sm text-primary">{gig.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <Button asChild size="sm" className="mt-6 w-full">
                    <Link href="#">
                        View All Gigs
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
    )
}
