import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

const artists = [
    { name: "Anyasa", genre: "Melodic House", avatar: "https://placehold.co/40x40.png?text=A" },
    { name: "Arjun Vagale", genre: "Techno", avatar: "https://placehold.co/40x40.png?text=AV" },
    { name: "Kohra", genre: "Progressive House", avatar: "https://placehold.co/40x40.png?text=K" },
]

export default function TrendingArtists() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Trending Artists</CardTitle>
                <CardDescription>Hot acts in the Indian electronic scene.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                {artists.map((artist, index) => (
                    <Link href="#" key={index} className="flex items-center gap-4 group">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                            <AvatarImage src={artist.avatar} alt="Avatar" data-ai-hint="artist portrait" />
                            <AvatarFallback>{artist.name.substring(0,2)}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                            <p className="text-sm font-medium leading-none group-hover:text-primary">{artist.name}</p>
                            <p className="text-sm text-muted-foreground">{artist.genre}</p>
                        </div>
                    </Link>
                ))}
            </CardContent>
        </Card>
    )
}
