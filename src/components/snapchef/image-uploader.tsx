'use client';

import { useState, useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { UploadCloud, Loader2 } from 'lucide-react';

interface ImageUploaderProps {
  onUpload: (dataUri: string) => void;
  isLoading: boolean;
  loadingState: 'analyzing' | 'generating' | 'idle' | 'error';
}

export default function ImageUploader({ onUpload, isLoading, loadingState }: ImageUploaderProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    if (file && imagePreview) {
      onUpload(imagePreview);
    }
  };

  const triggerFileSelect = () => fileInputRef.current?.click();

  const loadingMessages = {
    analyzing: 'Analyzing ingredients...',
    generating: 'Whipping up recipes...',
  };

  return (
    <Card className="shadow-lg border-2 border-dashed">
      <CardContent className="p-6 text-center">
        <Input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
          disabled={isLoading}
        />
        {imagePreview ? (
          <div className="relative w-full max-w-md mx-auto aspect-video rounded-lg overflow-hidden mb-4 border">
            <Image src={imagePreview} alt="Selected food" layout="fill" objectFit="cover" data-ai-hint="food photography" />
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center p-10 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors mb-4"
            onClick={triggerFileSelect}
            onKeyDown={(e) => e.key === 'Enter' && triggerFileSelect()}
            role="button"
            tabIndex={0}
            aria-label="Upload an image"
          >
            <UploadCloud className="w-16 h-16 text-muted-foreground mb-4" />
            <p className="text-muted-foreground font-semibold">Click or drag to upload a photo</p>
            <p className="text-sm text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
          </div>
        )}

        <Button onClick={handleUploadClick} disabled={!file || isLoading} size="lg">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              {loadingState === 'analyzing' ? loadingMessages.analyzing : loadingMessages.generating}
            </>
          ) : (
            'Generate Recipes'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
