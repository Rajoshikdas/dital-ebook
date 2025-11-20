import { UploadForm } from './components/upload-form';

export default function UploadPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">
          Add a New Book
        </h1>
        <p className="text-muted-foreground mt-2">
          Upload a PDF file to add it to your library. Our AI will help you tag it.
        </p>
      </div>
      <UploadForm />
    </div>
  );
}
