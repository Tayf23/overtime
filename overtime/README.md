# Portal App Frontend

A modern React 18 frontend application built with Next.js, PatternFly 6, and OIDC authentication.

## Technologies Used

- **React 18** - Latest React with hooks and concurrent features
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **PatternFly 6** - Enterprise UI component library
- **OIDC (OpenID Connect)** - Authentication and authorization
- **ESLint** - Code linting and formatting

## Features

- ✅ React 18 functional components with hooks
- ✅ Next.js App Router for modern routing
- ✅ TypeScript for type safety
- ✅ PatternFly 6 components for consistent UI
- ✅ OIDC authentication flow
- ✅ Responsive design with PatternFly
- ✅ Accessibility built-in with PatternFly components
- ✅ Modern project structure
- ✅ **Employees Management** - View managed employees with data from backend API
- ✅ **API Integration** - OpenAPI-generated types with `openapi-fetch` client
- ✅ **Error Handling** - Comprehensive error handling and user feedback

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### Environment Setup

1. Copy the environment template:
```bash
cp .env.example .env.local
```

2. Update the environment variables:
```
NEXT_PUBLIC_OIDC_AUTHORITY=https://your-oidc-provider.com
NEXT_PUBLIC_OIDC_CLIENT_ID=your-client-id
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

```bash
npm run build
npm run start
```

## Project Structure

```
src/
├── api/                    # API client and types
│   ├── client.ts          # OpenAPI fetch client configuration
│   ├── utils.ts           # API utilities and error handling
│   └── types/
│       └── td-types.ts    # Auto-generated OpenAPI types
├── app/                    # Next.js App Router pages
│   ├── employees/         # Employees management page
│   ├── callback/          # OIDC callback handler
│   ├── silent-callback/   # OIDC silent renewal callback
│   ├── globals.css        # Global styles with PatternFly
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── AppLayout.tsx      # Main application layout with navigation
│   └── ExampleComponent.tsx # Demo component
├── contexts/              # React contexts
│   └── AuthContext.tsx    # Authentication context
└── lib/                   # Utilities and configurations
    └── oidc-config.ts     # OIDC client configuration
```

## Authentication

This application uses OpenID Connect (OIDC) for authentication:

- **Login Flow**: Redirects to your OIDC provider
- **Token Management**: Automatic token renewal
- **Logout**: Secure logout with provider cleanup
- **Protected Routes**: Authentication-aware routing

### OIDC Configuration

Update the OIDC settings in `src/lib/oidc-config.ts` or use environment variables:

- `NEXT_PUBLIC_OIDC_AUTHORITY` - Your OIDC provider URL
- `NEXT_PUBLIC_OIDC_CLIENT_ID` - Your application's client ID

## PatternFly Components

This project uses PatternFly 6 for UI components:

- Consistent enterprise design language
- Built-in accessibility features
- Responsive components
- Comprehensive component library

## API Integration

The application integrates with a backend API using TypeScript-first approach:

### OpenAPI Types
- Auto-generated TypeScript types from OpenAPI specification
- Located in `src/api/types/td-types.ts`
- Provides full type safety for API requests and responses

### API Client
- Uses `openapi-fetch` for type-safe HTTP requests
- Automatic request/response validation
- Integrated authentication with OIDC tokens
- Error handling and response parsing

### Employees API
The `/employees` page demonstrates:
- Fetching managed employees data
- Displaying data in PatternFly table
- Error handling and loading states
- Authentication-aware API calls

Example API call:
```typescript
const { data, error } = await apiClient.GET('/td/employees');
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [PatternFly Documentation](https://www.patternfly.org/)
- [OIDC Client Documentation](https://github.com/authts/oidc-client-ts)
- [React Documentation](https://react.dev/)

## License

This project is licensed under the MIT License.
