'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateCoverArt, type GenerateCoverArtInput } from '@/ai/flows/generate-cover-art';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const schema = z.object({
  genre: z.string().min(1, 'Genre is required'),
  mood: z.string().min(1, 'Mood is required'),
  prompt: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function CoverArtPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsLoading(true);
    setGeneratedImage(null);
    try {
      const result = await generateCoverArt(data as GenerateCoverArtInput);
      if (result.coverArtDataUri) {
        setGeneratedImage(result.coverArtDataUri);
      } else {
        throw new Error('AI did not return an image.');
      }
    } catch (error) {
      console.error('Error generating cover art:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate cover art. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">AI Cover Art Generator</CardTitle>
          <CardDescription>
            Create unique cover art from metadata and prompts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="genre">Genre</Label>
                <Select name="genre" onValueChange={(value) => setValue('genre', value, { shouldValidate: true })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a genre..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="techno">Techno</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="ambient">Ambient</SelectItem>
                    <SelectItem value="lofi">Lofi</SelectItem>
                    <SelectItem value="dnb">Drum & Bass</SelectItem>
                  </SelectContent>
                </Select>
                {errors.genre && <p className="mt-1 text-sm text-destructive">{errors.genre.message}</p>}
              </div>
              <div>
                <Label htmlFor="mood">Mood</Label>
                 <Select name="mood" onValueChange={(value) => setValue('mood', value, { shouldValidate: true })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a mood..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dark">Dark & Gritty</SelectItem>
                    <SelectItem value="melancholic">Melancholic</SelectItem>
                    <SelectItem value="euphoric">Euphoric</SelectItem>
                    <SelectItem value="energetic">Energetic</SelectItem>
                    <SelectItem value="chill">Chill & Relaxed</SelectItem>
                  </SelectContent>
                </Select>
                {errors.mood && <p className="mt-1 text-sm text-destructive">{errors.mood.message}</p>}
              </div>
            </div>

            <div>
              <Label htmlFor="prompt">Prompt (Optional)</Label>
              <Textarea
                id="prompt"
                {...register('prompt')}
                placeholder="e.g., A brutalist structure in a neon-lit jungle..."
                className="min-h-[100px]"
              />
            </div>
            
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Cover Art
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Generated Art</CardTitle>
          <CardDescription>Your new cover art will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
            <div className="aspect-square w-full max-w-md overflow-hidden border-2 border-dashed border-border">
                {isLoading && (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-muted/50">
                        <Skeleton className="h-full w-full" />
                    </div>
                )}
                {!isLoading && generatedImage && (
                    <Image
                    src={generatedImage}
                    alt="Generated cover art"
                    width={512}
                    height={512}
                    className="h-full w-full object-cover"
                    data-ai-hint="album cover"
                    />
                )}
                {!isLoading && !generatedImage && (
                     <div className="flex h-full w-full flex-col items-center justify-center bg-muted/50 p-8 text-center">
                        <Palette className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-sm text-muted-foreground">Fill out the form and click generate</p>
                    </div>
                )}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
