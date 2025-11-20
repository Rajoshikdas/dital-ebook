'use client';

import { useEffect, useRef, useState, useActionState, useTransition } from 'react';
import { useFormStatus } from 'react-dom';
import { getBookSuggestions } from '../actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { UploadCloud, Loader2, CheckCircle, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const initialState = {
  success: false,
  message: '',
  suggestions: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Saving...
        </>
      ) : (
        'Save Book'
      )}
    </Button>
  );
}

export function UploadForm() {
  const [state, formAction] = useActionState(getBookSuggestions, initialState);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  useEffect(() => {
    // We only want to show toasts for the result of the action, not the initial state.
    if (!state.success && !state.message) return;

    toast({
      title: state.success ? 'Success' : 'Error',
      description: state.message,
      variant: state.success ? 'default' : 'destructive',
    });
  }, [state, toast]);

  const handleFileChange = (file: File | null) => {
    if (file) {
      setFileName(file.name);
      if (fileInputRef.current?.form) {
        const formData = new FormData(fileInputRef.current.form);
        startTransition(() => {
          formAction(formData);
        });
      }
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline">Book Details</CardTitle>
        <CardDescription>Upload a book and our AI will suggest tags and categories for you.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="file">Upload PDF</Label>
            <div
              className={cn(
                'relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors',
                 state.suggestions && 'border-primary'
              )}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                {isPending ? (
                  <Loader2 className="w-12 h-12 text-muted-foreground mb-3 animate-spin" />
                ) : state.suggestions ? (
                   <CheckCircle className="w-12 h-12 text-primary mb-3" />
                ) : (
                  <UploadCloud className="w-12 h-12 text-muted-foreground mb-3" />
                )}

                {fileName && !isPending ? (
                  <div className='flex items-center gap-2'>
                    <FileText className='h-5 w-5 text-muted-foreground' />
                    <p className="font-semibold text-primary">{fileName}</p>
                  </div>
                ) : (
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">{isPending ? 'Analyzing...' : 'Click to upload'}</span>
                    {!isPending && ' or drag and drop'}
                  </p>
                )}
                {!isPending && <p className="text-xs text-muted-foreground">PDF files only</p>}
              </div>
              <Input
                id="file"
                name="file"
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept=".pdf"
                onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                disabled={isPending}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" placeholder="The Last Digital Frontier" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="author">Author</Label>
              <Input id="author" name="author" placeholder="Kaelen Archivist" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="A story about saving books in a futuristic city..."
            />
          </div>
          
          {state.suggestions && (
            <div className="space-y-4 rounded-lg border bg-muted/30 p-4">
              <div>
                <Label>Suggested Categories</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {state.suggestions.categories.map((category) => (
                    <Badge key={category} variant="secondary">{category}</Badge>
                  ))}
                </div>
              </div>
               <div>
                <Label>Suggested Tags</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {state.suggestions.tags.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
