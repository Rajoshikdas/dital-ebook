
# Aesthetic eBook Library — Full Project Scaffold

**Goal:** A complete, developer-ready project plan for an online digital eBook system with an aesthetic library UI, PDF reader, upload flow, user accounts, and backend APIs. This document lists the full folder structure, important files (with starter code snippets where useful), database schema, API routes, PDF.js integration notes, and commands to run.

---

## 1) Tech stack (recommended)

* Frontend: React (Vite) + TypeScript
* Styling: TailwindCSS + shadcn/ui components (optional) + Framer Motion
* PDF rendering: PDF.js (mozilla/pdfjs-dist)
* State management: React Query (TanStack Query) for server sync
* Backend: Node.js + Express + TypeScript
* Auth: JWT (access + refresh) + password hashing (bcrypt)
* Database: MongoDB (Mongoose) or Firebase Firestore
* Storage: AWS S3 (production) / Local `uploads/` (dev)
* Deployment: Vercel or Netlify (frontend) + Railway / Render / Heroku / DigitalOcean (backend)

---

## 2) Project folder tree (top-level)

```
aesthetic-ebook-library/
├─ README.md
├─ .gitignore
├─ frontend/
│  ├─ package.json
│  ├─ vite.config.ts
│  ├─ tsconfig.json
│  ├─ postcss.config.cjs
│  ├─ tailwind.config.cjs
│  ├─ public/
│  │  └─ favicon.svg
│  └─ src/
│     ├─ main.tsx
│     ├─ index.css
│     ├─ App.tsx
│     ├─ types.d.ts
│     ├─ assets/
│     ├─ components/
│     │  ├─ Header.tsx
│     │  ├─ BookCard.tsx
│     │  └─ PdfReader.tsx
│     ├─ pages/
│     │  ├─ Home.tsx
│     │  ├─ ReaderPage.tsx
│     │  ├─ UploadPage.tsx
│     │  └─ BookDetails.tsx
│     ├─ hooks/
│     ├─ api/
│     │  └─ client.ts
│     └─ utils/
│        └─ extractCover.ts

├─ backend/
│  ├─ package.json
│  ├─ tsconfig.json
│  ├─ src/
│  │  ├─ server.ts
│  │  ├─ app.ts
│  │  ├─ config/
│  │  │  └─ aws.ts
│  │  ├─ routes/
│  │  │  ├─ auth.ts
│  │  │  ├─ books.ts
│  │  │  └─ uploads.ts
│  │  ├─ controllers/
│  │  │  ├─ authController.ts
│  │  │  └─ booksController.ts
│  │  ├─ models/
│  │  │  ├─ User.ts
│  │  │  └─ Book.ts
│  │  ├─ middleware/
│  │  │  └─ auth.ts
│  │  └─ services/
│  │     └─ s3Service.ts
│  └─ uploads/  (dev local storage)

├─ infra/   (optional - docker, infra scripts)
│  ├─ docker-compose.yml
│  └─ Dockerfile.backend

```

---

## 3) Key frontend files (starter code snippets)

> **Note:** Frontend uses Vite + React + TypeScript. Below are short, copyable starter snippets for the most important files.

### `frontend/package.json` (essential deps)

```json
{
  "name": "aesthetic-ebook-frontend",
  "version": "0.0.1",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "@tanstack/react-query": "^4.0.0",
    "pdfjs-dist": "^3.0.0",
    "framer-motion": "^7.0.0",
    "axios": "^1.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "vite": "^5.0.0",
    "tailwindcss": "^4.0.0",
    "postcss": "^8.0.0",
    "autoprefixer": "^10.0.0"
  }
}
```

### `frontend/src/main.tsx`

```tsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'
import './index.css'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
)
```

### `frontend/src/App.tsx` (router + basic layout)

```tsx
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ReaderPage from './pages/ReaderPage'
import UploadPage from './pages/UploadPage'
import BookDetails from './pages/BookDetails'

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/reader/:bookId" element={<ReaderPage/>} />
        <Route path="/upload" element={<UploadPage/>} />
        <Route path="/books/:bookId" element={<BookDetails/>} />
      </Routes>
    </BrowserRouter>
  )
}
```

### `frontend/src/components/PdfReader.tsx` (using PDF.js)

```tsx
import React, { useEffect, useRef, useState } from 'react'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'

GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${(getDocument as any).version}/pdf.worker.min.js`

export default function PdfReader({ url }: { url: string }){
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [pageNum, setPageNum] = useState(1)
  const [pdf, setPdf] = useState<any>(null)

  useEffect(()=>{
    let cancelled = false
    ;(async ()=>{
      const doc = await getDocument(url).promise
      if(cancelled) return
      setPdf(doc)
    })()
    return ()=>{ cancelled = true }
  },[url])

  useEffect(()=>{
    if(!pdf) return
    let cancelled = false
    ;(async ()=>{
      const page = await pdf.getPage(pageNum)
      if(cancelled) return
      const viewport = page.getViewport({ scale: 1.4 })
      const canvas = canvasRef.current!
      const ctx = canvas.getContext('2d')!
      canvas.height = viewport.height
      canvas.width = viewport.width
      await page.render({ canvasContext: ctx, viewport }).promise
    })()
    return ()=>{ cancelled = true }
  },[pdf, pageNum])

  if(!pdf) return <div>Loading PDF…</div>

  return (
    <div>
      <div className="pdf-controls mb-2">
        <button onClick={()=> setPageNum((p)=> Math.max(1, p-1))}>Prev</button>
        <span>{pageNum} / {pdf.numPages}</span>
        <button onClick={()=> setPageNum((p)=> Math.min(pdf.numPages, p+1))}>Next</button>
      </div>
      <canvas ref={canvasRef} />
    </div>
  )
}
```

---

## 4) Key backend files & API design (Node + Express + TypeScript)

### `backend/package.json` (essential deps)

```json
{
  "name": "aesthetic-ebook-backend",
  "version": "0.0.1",
  "scripts": {
    "dev": "ts-node-dev --respawn src/server.ts",
    "start": "node dist/server.js"
  },
  "dependencies": {
    "express": "^4.18.0",
    "mongoose": "^7.0.0",
    "bcrypt": "^5.0.0",
    "jsonwebtoken": "^9.0.0",
    "multer": "^1.4.0",
    "aws-sdk": "^2.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "ts-node-dev": "^2.0.0"
  }
}
```

### `backend/src/models/Book.ts` (Mongoose)

```ts
import { Schema, model } from 'mongoose'

const BookSchema = new Schema({
  title: { type: String, required: true },
  author: { type: String },
  description: { type: String },
  coverUrl: { type: String },
  fileUrl: { type: String, required: true },
  uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  category: { type: String },
  pages: { type: Number },
  createdAt: { type: Date, default: Date.now }
})

export const Book = model('Book', BookSchema)
```

### `backend/src/models/User.ts`

```ts
import { Schema, model } from 'mongoose'

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  name: String,
  favorites: [{ type: Schema.Types.ObjectId, ref: 'Book' }],
  createdAt: { type: Date, default: Date.now }
})

export const User = model('User', UserSchema)
```

### Important API endpoints (summary)

```
POST /api/auth/register         -> register (email + password)
POST /api/auth/login            -> login (returns JWT)
GET  /api/books                 -> list books (search, category, pagination)
GET  /api/books/:id             -> book details
POST /api/books                 -> create book (multipart form, JWT required)
GET  /api/books/:id/file        -> redirect / stream PDF file (protected optional)
POST /api/uploads/signed-url    -> generate S3 signed upload url (optional)
```

### Upload flow (dev vs prod)

* **Dev:** Use `multer` to store uploaded PDFs in `backend/uploads/` and serve statically via Express.
* **Prod:** Use direct S3 uploads (frontend requests signed URL from backend, uploads to S3, then informs backend of file URL).

---

## 5) Database schema & indexes

**Book (MongoDB)**

* `_id` (ObjectId)
* `title` (string) — text index for search
* `author` (string)
* `description` (string)
* `category` (string)
* `coverUrl` (string)
* `fileUrl` (string)
* `pages` (number)
* `uploadedBy` (ObjectId -> user)
* `createdAt` (date)

Create a text index for `title` and `author`:

```js
BookSchema.index({ title: 'text', author: 'text', description: 'text' })
```

---

## 6) PDF cover extraction (optional)

* Use `pdf-lib` or `pdfjs-dist` on the backend to extract the first page and render a small JPEG/PNG as `coverUrl`. Alternatively, let users upload a separate cover image at upload time.
* For a lightweight approach, render the first page on the frontend using `pdfjs-dist`, draw to canvas, `toDataURL()`, and send to backend as base64 to be stored as the cover image.

---

## 7) Authentication & security notes

* Use bcrypt to hash passwords.
* Issue JWT access tokens (short expiry) + refresh tokens (longer expiry, stored server-side or via httpOnly cookie).
* Protect upload & book creation endpoints with auth middleware.
* Validate file types (`application/pdf`) and set file size limits.
* Sanitize any text fields.
* For public reading, you may allow unauthenticated streaming, or require login depending on your offering.

---

## 8) UI & UX notes (aesthetic library look)

* Grid of book covers (rounded, subtle shadows), soft neutral background gradient.
* Keep typography calm: Inter / DM Sans / system fonts with generous spacing.
* Use warm accent color for progress bars and CTA buttons (e.g., indigo → teal gradient).
* Animated hover lift on cards (framer-motion `y: -6, scale: 1.02`).
* Include a shelf-like featured area with categories as tabs.
* Provide reading modes: `Day`, `Night`, `Sepia`.

---

## 9) Developer commands (quick start)

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

**Backend**

```bash
cd backend
npm install
npm run dev
```

**If using Docker**

```bash
docker-compose up --build
```

---

## 10) Deployment checklist

* Move file uploads to S3 / Cloud storage
* Set proper CORS on backend
* Use env variables (JWT secret, DB URI) and never commit secrets
* Enable HTTPS (platform will handle automatically for Vercel/Netlify)
* Add rate-limiting and file scanning if open to public uploads

---

## 11) What I can generate next (I will produce one file per turn in the canvas)

Pick one of the following and I will create the full file in the canvas for you (ready to copy/paste):

* `frontend/src/pages/ReaderPage.tsx` (PDF.js-powered reader with toolbar)
* `frontend/src/pages/UploadPage.tsx` (upload UI + thumbnail extraction)
* `backend/src/routes/books.ts` (Express route handlers for books + multer)
* `backend/src/controllers/booksController.ts` (controller logic)
* `frontend/src/components/PdfReader.tsx` (fully fleshed, with zoom and page thumbnails)
* `docker-compose.yml` and `Dockerfile.backend`

---

If you want me to start **creating the actual file contents for every file** sequentially, tell me **"Start creating files"** and name the **first file** you'd like. I will create that file in the canvas next.

---

**Ready when you are — tell me which file to make first or say *Start creating files*.**
