# Profile Picture Maker

A Next.js web application for creating and customizing profile pictures with background removal and various styling options.

## Features

- Background removal using Replicate's API
- Drag-and-drop image upload
- Multiple shape options (circle, square, vertical)
- Layer-based editing system
- Real-time preview
- Export to high-resolution PNG

## Tech Stack

- Next.js 14 with TypeScript
- Tailwind CSS for styling
- React Konva for canvas manipulation
- Zustand for state management
- Replicate API for background removal

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/pfp_maker.git
   cd pfp_maker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory and add your Replicate API token:
   ```
   REPLICATE_API_TOKEN=your_replicate_api_token_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── editor/           # Editor page
│   └── page.tsx          # Home page
├── components/            # React components
├── lib/                   # Utility functions and store
├── types/                # TypeScript types
└── utils/                # Helper functions
```

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
