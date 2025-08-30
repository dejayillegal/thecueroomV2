'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { generateMeme } from '@/ai/flows/generate-meme';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Smile, Wand2, Upload } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { toBase64 } from '@/lib/utils';

export default function MemeGeneratorPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedMeme, setGeneratedMeme] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const base64 = await toBase64(file);
      setReferenceImage(base64);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) {
      toast({
        title: 'Prompt is required',
        description: 'Please enter a prompt to generate a meme.',
        variant: 'destructive',
      });
      return;
    }
    
    setIsLoading(true);
    setGeneratedMeme(null);
    try {
      const result = await generateMeme({
        prompt,
        ...(referenceImage && { referenceImage }),
      });
      if (result.memeImage) {
        setGeneratedMeme(result.memeImage);
      } else {
        throw new Error('AI did not return an image.');
      }
    } catch (error) {
      console.error('Error generating meme:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate meme. Please try again.',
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
          <CardTitle className="font-headline text-2xl">AI Meme Generator</CardTitle>
          <CardDescription>
            Create on-brand memes from a prompt and optional reference image.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="prompt">Prompt</Label>
              <Textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., That feeling when the DJ plays your track..."
                className="min-h-[100px]"
                required
              />
            </div>

            <div>
              <Label htmlFor="reference-image">Reference Image (Optional)</Label>
              <Input
                id="reference-image"
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="w-full"
              >
                <Upload className="mr-2 h-4 w-4" />
                {referenceImage ? 'Change Image' : 'Upload Image'}
              </Button>
              {referenceImage && (
                <div className="mt-4 overflow-hidden border-2 border-dashed p-2">
                  <Image src={referenceImage} alt="Reference preview" width={100} height={100} className="mx-auto" />
                </div>
              )}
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
                  Generate Meme
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Generated Meme</CardTitle>
          <CardDescription>Your new meme will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
          <div className="w-full max-w-md overflow-hidden border-2 border-dashed border-border">
            {isLoading && (
              <div className="flex aspect-video h-full w-full flex-col items-center justify-center bg-muted/50">
                <Skeleton className="h-full w-full" />
              </div>
            )}
            {!isLoading && generatedMeme && (
              <Image
                src={generatedMeme}
                alt="Generated meme"
                width={512}
                height={512}
                className="h-full w-full object-contain"
                data-ai-hint="meme funny"
              />
            )}
            {!isLoading && !generatedMeme && (
              <div className="flex aspect-video h-full w-full flex-col items-center justify-center bg-muted/50 p-8 text-center">
                <Smile className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-sm text-muted-foreground">Your creation awaits</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
