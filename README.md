### React 19 + Vite + TanStack Router

I chose to step away from the mainstream frameworks (Next.js, Remix) and build with a more modern, lightweight stack. This is the first time I'm trying this setup and that is why I got in some trouble with SSR, more about that down below.

- **React 19**: Latest React with built-in SSR capabilities and improved performance
- **Vite**: Lightning-fast build tool that's becoming the new standard
- **TanStack Router**: Type-safe routing with excellent developer experience

### Data Layer Architecture

The app follows a clean data layer principle that separates concerns:

```
src/
├── features/products/
│   ├── services/     # API calls and data transformation
│   ├── hooks/        # React Query hooks for data fetching
│   ├── types/        # TypeScript interfaces
│   └── components/   # UI components
```

### State Management: Zustand Over Redux

- **Simple**: No providers, no complex setup
- **Type-safe**: Full TypeScript support out of the box
- **Lightweight**: Minimal bundle size impact
- **Persistent**: Built-in localStorage persistence for cart data

## Testing Strategy

- **Unit tests** for core components (ProductCard, ProductFilters)
- **No visual testing** - it's overkill for this scope and often becomes maintenance overhead
- **Mocked API calls** to ensure reliable test execution

## SSR Implementation Attempt.

I encountered significant challenges with TanStack Router v1's SSR implementation. The router has an internal Suspense-based rendering system that created hydration mismatches between server and client. I systematically tried multiple approaches including router state injection, waiting for router ready states, and direct route tree rendering, but couldn't achieve proper state synchronization
Due to time constraints i decided to leave this and not put more hours on getting this to work.

## What's Not Finished

- **SSR**: Abandoned due to TanStack Router v1 limitations
- **Advanced filtering**: Basic price filtering is implemented, but could be extended

## 🚀 Getting Started

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

## Trade-offs Made

1. **Client-side rendering over SSR**: Better performance now, but loses SEO benefits
2. **Simple pagination over lazy loading**: More predictable, better accessibility
3. **Zustand over Redux**: Simpler setup, but less ecosystem support
