'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockNews, type NewsItem } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { ArrowUpRight, Rss } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const categories = ['All', 'Techno', 'House', 'Electronic', 'Industry'];

export default function NewsPage() {
    const [filter, setFilter] = useState('All');
    
    const filteredNews = filter === 'All' 
        ? mockNews 
        : mockNews.filter(item => item.category === filter);

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-headline">News Feed</h1>
                    <p className="text-muted-foreground">The latest from the electronic music world.</p>
                </div>
                <Tabs defaultValue="All" onValueChange={setFilter} className="hidden md:block">
                    <TabsList>
                        {categories.map(category => (
                            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
            </div>

            <div className="grid gap-6">
                {filteredNews.map((item: NewsItem) => (
                    <Card key={item.id}>
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <Badge variant="secondary">{item.category}</Badge>
                                        {item.region && <Badge variant="outline">{item.region}</Badge>}
                                    </div>
                                    <CardTitle className="text-lg font-semibold hover:text-primary">
                                        <Link href={item.url}>{item.title}</Link>
                                    </CardTitle>
                                </div>
                                <Button variant="ghost" size="icon" asChild>
                                    <Link href={item.url} target="_blank">
                                        <ArrowUpRight className="h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardFooter>
                            <div className="flex items-center text-sm text-muted-foreground">
                                <Rss className="h-4 w-4 mr-2" />
                                <span>{item.source} &middot; {item.timestamp}</span>
                            </div>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
