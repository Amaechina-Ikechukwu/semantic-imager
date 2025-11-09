# Imager

A modern, responsive image gallery application built with React, TypeScript, Vite, and Firebase. Features include image search, upload functionality, and a beautiful UI powered by Tailwind CSS.

## Features

- **Semantic Image Search** - Search through your image collection with intelligent semantic search
- **Image Upload** - Upload images directly to Firebase Storage with drag-and-drop support
- **Modern UI** - Beautiful, responsive design with Tailwind CSS v4
- **Fast Performance** - Built with Vite for lightning-fast development and optimized builds
- **Firebase Integration** - Seamless cloud storage with Firebase
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Skeleton Loading** - Smooth loading states for better UX
- **Image Preview** - Full-screen image preview with details

## Tech Stack

- **Frontend Framework:** React 19 with TypeScript
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS v4
- **Cloud Storage:** Firebase Storage
- **Package Manager:** pnpm
- **Compiler:** React Compiler (enabled)

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 20 or higher)
- pnpm (recommended) or npm/yarn
- A Firebase project with Storage enabled

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd imager
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory and add your configuration:

```env
VITE_IMAGE_API_URL=https://your-api-endpoint.com/api/images
VITE_IMAGE_SEARCH_URL=https://your-api-endpoint.com/api/search
```

See `.env.example` for all available environment variables.

### 4. Configure Firebase

Update the Firebase configuration in `src/firebase.ts` with your project credentials:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### 5. Run the development server

```bash
pnpm dev
```

The application will be available at `http://localhost:5173`

## Building for Production

```bash
pnpm build
```

The built files will be in the `dist` directory.

To preview the production build locally:

```bash
pnpm preview
```

## Deploying to Netlify

This project is pre-configured for Netlify deployment.

### Option 1: Deploy via Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login to Netlify:
```bash
netlify login
```

3. Initialize and deploy:
```bash
netlify init
```

### Option 2: Deploy via GitHub

1. Push your code to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Netlify will automatically detect the build settings from `netlify.toml`
6. Add your environment variables in the Netlify dashboard:
   - Go to Site settings → Environment variables
   - Add `VITE_IMAGE_API_URL` and `VITE_IMAGE_SEARCH_URL`
7. Click "Deploy site"

### Option 3: Manual Deploy

```bash
# Build the project
pnpm build

# Deploy the dist folder
netlify deploy --prod --dir=dist
```

### Environment Variables in Netlify

Set these in the Netlify dashboard under Site settings → Environment variables:

- `VITE_IMAGE_API_URL` - Your image API endpoint
- `VITE_IMAGE_SEARCH_URL` - Your search API endpoint

## Project Structure

```
imager/
├── public/              # Static assets
│   └── _redirects      # Netlify SPA routing
├── src/
│   ├── assets/         # Images, fonts, etc.
│   ├── components/     # React components
│   │   ├── Header.tsx
│   │   ├── ImageCard.tsx
│   │   ├── ImageList.tsx
│   │   ├── ImagePreview.tsx
│   │   ├── SearchBar.tsx
│   │   ├── Skeleton.tsx
│   │   └── UploadModal.tsx
│   ├── App.tsx         # Main application component
│   ├── firebase.ts     # Firebase configuration
│   ├── types.ts        # TypeScript type definitions
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles
├── netlify.toml        # Netlify configuration
├── .env.example        # Environment variables template
├── package.json        # Dependencies and scripts
├── vite.config.ts      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── tsconfig.json       # TypeScript configuration
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## Configuration

### Vite Configuration

The project uses Vite with React plugin and Tailwind CSS integration. The React Compiler is enabled for optimized builds.

### Tailwind CSS

Tailwind CSS v4 is configured with PostCSS for modern styling capabilities.

### TypeScript

The project uses TypeScript with strict type checking enabled for better code quality and developer experience.

## Troubleshooting

### Build Issues

If you encounter build issues:

1. Clear the cache and reinstall dependencies:
```bash
rm -rf node_modules pnpm-lock.yaml dist
pnpm install
```

2. Ensure you're using Node.js version 20 or higher

### Environment Variables Not Working

- Make sure your `.env` file is in the root directory
- Environment variables must start with `VITE_` to be exposed to the client
- Restart the dev server after changing environment variables

### Firebase Upload Issues

- Verify your Firebase configuration in `src/firebase.ts`
- Check Firebase Storage rules in your Firebase console
- Ensure your Firebase project has Storage enabled

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## Development Notes

### React Compiler

The React Compiler is enabled on this project. This experimental feature optimizes React components automatically but may impact development build times. See [React Compiler documentation](https://react.dev/learn/react-compiler) for more information.

### Performance Optimization

- Images are lazy-loaded for better performance
- Skeleton screens provide better perceived performance
- Build output is optimized with code splitting and tree shaking
- Static assets are cached with appropriate headers via Netlify

---

Built with React, TypeScript, and Vite
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
