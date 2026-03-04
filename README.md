# Image Utility App

A full-stack image processing toolkit built with the MERN stack (Express/Node backend, React/Vite frontend). Provides browser-based and server-side tools for compressing, resizing, cropping, converting, rotating, and removing backgrounds from images.

## Tech Stack

**Frontend:** React (Vite) · TypeScript · Tailwind CSS v4 · react-router-dom · lucide-react  
**Backend:** Node.js · Express · Sharp · Multer · CORS  

## Features

| Tool | Processing | Description |
|------|-----------|-------------|
| Compress Image | Server | Reduce file size with quality control |
| Resize & Convert | Server | Resize by dimensions/percentage, convert formats (JPEG, PNG, WebP, AVIF) |
| Crop Image | Client | Interactive cropper with aspect ratio presets |
| Rotate & Flip | Client | Rotate 90°/180°/270° and flip horizontal/vertical |
| Remove Background | Client | AI-powered background removal in the browser |
| Bulk Processing | Server | Batch convert/compress images, download as ZIP |

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Clone the repo
git clone <repo-url>
cd image-utility-app

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install

# Start the backend (from /server)
cd ../server
npm run dev
# → runs on http://localhost:5000

# Start the frontend (from /client, in a new terminal)
cd ../client
npm run dev
# → runs on http://localhost:5173
```

### Environment

No `.env` file required for basic usage. The client proxies API requests to `http://localhost:5000`.

## Project Structure

```
image-utility-app/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages (one per tool)
│   │   ├── lib/            # Utility functions
│   │   ├── App.tsx         # Router setup
│   │   ├── main.tsx        # Entry point
│   │   └── index.css       # Tailwind imports
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
├── server/                 # Express backend
│   ├── routes/
│   │   └── imageRoutes.js  # All image processing endpoints
│   ├── uploads/            # Temp upload directory
│   ├── index.js            # Server entry point
│   └── package.json
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/images/compress` | Compress an image |
| POST | `/api/images/resize` | Resize an image |
| POST | `/api/images/convert` | Convert image format |
| POST | `/api/images/bulk` | Bulk process images (returns ZIP) |

## License

MIT
