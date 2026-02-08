# Dashboard v2 - Agent Context

## Project Overview

This is a modern dashboard application built with Next.js 15, React 19, TypeScript, and shadcn/ui. The dashboard features a collapsible sidebar, authentication system, dark mode support, and is designed for easy customization and extension.

## Tech Stack

### Core Framework
- **Next.js 15.1.7** - React framework with App Router
- **React 19.0.0** - UI library
- **TypeScript 5** - Type safety
- **Node.js** - Runtime environment

### UI & Styling
- **shadcn/ui** - Component library (New York style, with RSC support)
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **lucide-react** - Icon library
- **next-themes** - Dark mode support
- **CSS Variables** - Theme customization (HSL color system)

### Authentication
- **next-auth v5.0.0-beta.30** - Authentication library
- **JWT** - Session strategy
- **Credentials Provider** - Login with email/password (demo mode)

### Form Handling & Validation
- **React Hook Form 7.71.1** - Form state management
- **Zod 4.3.5** - Schema validation
- **@hookform/resolvers** - Integration between React Hook Form and Zod

### Data & State Management
- **TanStack React Table 8.21.3** - Advanced table/data grid functionality
- **recharts 3.6.0** - Chart library for data visualization

### Notifications
- **sonner 2.0.7** - Toast notification system

## Architecture

### Directory Structure

```
src/
├── app/
│   ├── (authenticated)/          # Protected routes group
│   │   ├── layout.tsx            # Authenticated layout with sidebar
│   │   ├── page.tsx              # Dashboard home
│   │   ├── users/
│   │   ├── products/
│   │   ├── reports/
│   │   ├── analytics/
│   │   └── settings/
│   │       ├── general/
│   │       └── account/
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth]/
│   │           └── route.ts      # NextAuth API route
│   ├── login/
│   │   └── page.tsx              # Login page
│   ├── layout.tsx                # Root layout with theme provider
│   └── globals.css               # Global styles and CSS variables
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── app-sidebar.tsx           # Server component wrapper for sidebar
│   ├── sidebar-client.tsx        # Client component for sidebar UI
│   ├── menu-item.tsx             # Navigation menu item component
│   ├── app-sections.ts           # Navigation structure definition
│   ├── theme-provider.tsx        # next-themes provider wrapper
│   └── theme-toggle.tsx          # Dark mode toggle button
├── lib/
│   ├── auth.ts                   # Auth helper functions
│   ├── auth.config.ts            # NextAuth configuration
│   └── utils.ts                  # Utility functions (cn helper)
└── hooks/
    └── use-mobile.tsx            # Mobile detection hook
```

### Key Architectural Decisions

#### 1. **Server/Client Component Split**
- **Server Components**: Handle data fetching, authentication checks
- **Client Components**: Handle interactivity, hooks, browser APIs
- **Icon Pattern**: Icon names passed as strings, resolved to components on client side

#### 2. **Authentication Flow**
- NextAuth v5 (beta) with custom configuration
- JWT-based sessions
- Demo credentials: `demo@example.com` / `demo`
- Protected routes redirect to `/login` if unauthenticated
- Session data serialized to plain objects before passing to client

#### 3. **Theme System**
- CSS variables for all colors (HSL format)
- Dark mode using `class` strategy
- System theme detection enabled
- Separate color schemes for sidebar and charts

#### 4. **Route Groups**
- `(authenticated)` - Protected routes with sidebar layout
- Root `/` route handled by authenticated layout
- `/login` - Public login page

## Configuration Files

### `components.json`
shadcn/ui configuration:
- Style: `new-york`
- RSC: `true`
- CSS Variables: `true`
- Base color: `slate`
- Path aliases configured

### `tailwind.config.ts`
Custom theme extensions:
- Sidebar color system
- Chart colors (1-5)
- Border radius variables
- Dark mode support

### `.env.local`
Environment variables:
```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production
```

## Navigation Structure

Defined in `src/components/app-sections.ts`:

### Application Section
- Dashboard (`/`)
- Users (`/users`)
- Products (`/products`)
- Reports (`/reports`)
- Analytics (`/analytics`)

### Settings Section
- General (`/settings/general`)
- Account (`/settings/account`)

To add new navigation items:
1. Add route to `app-sections.ts`
2. Create corresponding page in `src/app/(authenticated)/`
3. Use existing lucide-react icon name

## Key Features

### 1. Collapsible Sidebar
- Expand/collapse with trigger button
- Grouped navigation sections
- Active state highlighting
- User profile dropdown in footer
- Avatar with user initials

### 2. Authentication
- Login form with validation
- Protected routes
- Session management
- Logout functionality

### 3. Dark Mode
- Light/dark/system themes
- Toggle in header
- Persistent across sessions
- CSS variable-based theming

### 4. Dashboard Components
- Stat cards with dummy data
- Chart placeholders (recharts ready)
- Recent activity feed
- Responsive grid layout

## Common Tasks

### Adding a New Page
1. Create file: `src/app/(authenticated)/new-page/page.tsx`
2. Add to navigation: `src/components/app-sections.ts`
3. Use Card components for consistent styling

### Adding a New shadcn/ui Component
```bash
npx shadcn@latest add [component-name]
```

### Customizing Theme Colors
Edit CSS variables in `src/app/globals.css`:
- Light theme: `:root`
- Dark theme: `.dark`

### Replacing Demo Authentication
1. Update `src/lib/auth.config.ts`
2. Replace `authorize` function with actual API call
3. Update `.env.local` with real credentials

### Adding Charts
Use recharts (already installed):
```tsx
import { LineChart, Line, XAxis, YAxis } from "recharts"
```

### Adding Data Tables
Use TanStack React Table (already installed):
```tsx
import { useReactTable } from "@tanstack/react-table"
```

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Git Commit Convention

This project follows the Conventional Commits specification for clear and semantic commit messages.

### Commit Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that don't affect code meaning (white-space, formatting, missing semi-colons)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **perf**: Code change that improves performance
- **test**: Adding missing tests or correcting existing tests
- **chore**: Changes to build process or auxiliary tools
- **ci**: Changes to CI configuration files and scripts
- **build**: Changes that affect the build system or external dependencies

### Scope (optional)
The scope should specify the place of the commit change:
- `auth` - Authentication related
- `sidebar` - Sidebar component
- `theme` - Theming and styling
- `nav` - Navigation
- `ui` - UI components
- `api` - API routes
- `config` - Configuration files
- `deps` - Dependencies

### Examples

```bash
# Adding a new feature
git commit -m "feat(nav): add notifications section to sidebar"

# Fixing a bug
git commit -m "fix(auth): resolve redirect loop on login"

# Updating documentation
git commit -m "docs: add API integration guide to README"

# Refactoring code
git commit -m "refactor(sidebar): split server and client components"

# Styling changes
git commit -m "style(dashboard): adjust card spacing on mobile"

# Performance improvement
git commit -m "perf(table): implement virtualization for large datasets"

# Adding tests
git commit -m "test(auth): add unit tests for session validation"

# Dependency updates
git commit -m "chore(deps): upgrade next-auth to v5.0.0"

# Configuration changes
git commit -m "chore(config): update tailwind content paths"
```

### Multi-line Commits

For more complex changes, use a body and footer:

```bash
git commit -m "feat(charts): add revenue analytics dashboard

- Implement monthly revenue chart with recharts
- Add year-over-year comparison
- Create reusable chart wrapper component
- Add loading states and error handling

Closes #123"
```

### Breaking Changes

If a commit introduces breaking changes, add `BREAKING CHANGE:` in the footer:

```bash
git commit -m "refactor(auth)!: migrate to next-auth v5

BREAKING CHANGE: Session API has changed. Update all getServerSession calls to use auth() instead."
```

## Troubleshooting

### Common Issues

#### 1. "Only plain objects can be passed to Client Components"
- **Cause**: Passing class instances or functions between server/client components
- **Solution**: Serialize data to plain objects, pass icon names as strings

#### 2. Redirect Loop on Login
- **Cause**: Root page redirecting to itself
- **Solution**: Ensure authenticated route handles `/`, no duplicate root page

#### 3. Dark Mode Flashing
- **Cause**: Theme not loaded before render
- **Solution**: Use `suppressHydrationWarning` on `<html>` tag (already configured)

#### 4. Icons Not Showing
- **Cause**: Icon component not being resolved from string name
- **Solution**: Check icon name matches lucide-react export (case-sensitive)

## Environment Setup

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation
```bash
npm install
```

### Environment Variables
Create `.env.local`:
```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<generate-random-string>
```

Generate secret:
```bash
openssl rand -base64 32
```

## Notes for Future Development

1. **Authentication**: Currently uses demo credentials. Replace with actual authentication provider.

2. **Database**: No database configured. Consider adding Prisma/Drizzle for data persistence.

3. **API Routes**: Add API routes in `src/app/api/` for backend functionality.

4. **Forms**: React Hook Form + Zod are ready. Create reusable form components.

5. **Tables**: TanStack React Table is installed. Implement data tables with sorting/filtering.

6. **Charts**: recharts is ready. Replace placeholder with actual data visualizations.

7. **Testing**: No tests configured. Consider adding Vitest or Jest.

8. **Error Handling**: Add error boundaries and error pages.

9. **Loading States**: Add loading.tsx files for better UX.

10. **Accessibility**: Ensure ARIA labels and keyboard navigation throughout.

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui Docs](https://ui.shadcn.com)
- [NextAuth v5 Docs](https://authjs.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Hook Form Docs](https://react-hook-form.com)
- [TanStack Table Docs](https://tanstack.com/table)
- [recharts Docs](https://recharts.org)
