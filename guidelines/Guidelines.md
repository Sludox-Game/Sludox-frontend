# Sludox Frontend Guidelines

## General Guidelines

- **Tech Stack**: React 18 with TypeScript, Vite 6, Tailwind CSS v4, React Router v7
- **Routing**: Use `react-router` v7 with `createBrowserRouter`. Routes are defined in `src/app/routes.tsx`
- **State Management**: Use React Context for global state (see `WalletContext.tsx` and `GameContext.tsx`). Keep local state with `useState`/`useReducer`
- **Animations**: Use `motion` from the `motion` package (formerly Framer Motion) for all animations
- **Icons**: Use `lucide-react` for all iconography
- **Notifications**: Use `sonner` toast library (`toast.success()`, `toast.error()`)
- **Path Aliases**: Use `@/` alias pointing to `src/` directory (e.g., `@/app/components/ui/button`)
- **File Organization**: Pages go in `src/app/pages/`, components in `src/app/components/`, contexts in `src/app/contexts/`, UI primitives in `src/app/components/ui/`
- **Keep file sizes manageable**: Extract reusable logic into custom hooks or helper files
- **Refactor as you go**: Keep code clean and well-organized

## Design System Guidelines

### Brand & Colors
- **Primary Background**: `bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900` (dark gradient)
- **CTA / Accent Color**: Yellow-to-orange gradient (`bg-gradient-to-r from-yellow-400 to-orange-500`)
- **Text on Dark Background**: White (`text-white`) with opacity variants (`text-white/60`, `text-white/70`, `text-white/80`)
- **Card Background**: `bg-white/10 border-white/20 backdrop-blur-sm` (glass morphism effect)
- **Player Colors**: Red (`red-500`), Blue (`blue-500`), Green (`green-500`), Yellow (`yellow-500`)
- **Economic Highlights**: Yellow for XLM amounts, Green for positive values (capture rewards, earnings), Purple for loss tickets/rebate pool
- **Destructive Actions**: Red (`text-red-500`, `border-red-500`)
- **Dark Mode**: Supported via `.dark` class with CSS custom properties in `theme.css`

### Typography
- **Base Font Size**: 16px (`--font-size: 16px`)
- **Font Weights**: Medium (500) for headings/labels/buttons, Normal (400) for inputs/body text
- **Headings**: h1 = text-2xl, h2 = text-xl, h3 = text-lg, h4 = text-base (all medium weight, line-height 1.5)
- **Labels & Buttons**: text-base, font-medium, line-height 1.5
- **Inputs**: text-base, font-normal, line-height 1.5

### Layout & Spacing
- **Page Structure**: Full-screen container with `min-h-screen` + gradient background
- **Header**: Fixed-style header with `border-b border-white/10 backdrop-blur-sm`, container with `px-4 py-4`
- **Content Container**: `container mx-auto px-4` with responsive padding
- **Grid System**: Use Tailwind grid (`grid md:grid-cols-2 lg:grid-cols-4 gap-6`) for feature layouts
- **Cards**: Use the `Card` component from `src/app/components/ui/card.tsx` with glass morphism styling
- **Border Radius**: Default `rounded-lg` for cards, `rounded-xl` for dice, `rounded-full` for avatars/tokens
- **Spacing**: Use Tailwind spacing scale (gap-3, gap-4, gap-6, space-y-2, space-y-3, space-y-4, space-y-6)

### Components

#### Button
- **Primary CTA**: `bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold`
- **Outline (on dark)**: `variant="outline"` with `className="border-white/20 text-white hover:bg-white/10"`
- **Ghost (on dark)**: `variant="ghost"` with `className="text-white hover:bg-white/10"`
- **Destructive**: `variant="outline"` with `className="border-red-500 text-red-500 hover:bg-red-500/10"`
- **Sizes**: `size="lg"` for primary actions, `size="sm"` for secondary, `size="default"` for standard
- **Disabled State**: Use `disabled` prop (handles opacity and pointer-events automatically)

#### Card
- **Standard (on dark)**: `className="bg-white/10 border-white/20 backdrop-blur-sm"`
- **Highlighted**: Add colored left border with `border-l-4 border-l-{color}-500`
- **Active State**: Add `border-4` with player color border + `shadow-lg scale-105`
- **Sub-sections inside cards**: Use `bg-white/5 rounded-lg p-3` or `p-4` for nested content areas

#### Badge
- **Default**: `variant="default"` with custom color class (e.g., `bg-green-500 hover:bg-green-600`)
- **Secondary**: `variant="secondary"` for neutral badges (e.g., AI indicator)
- **Status**: Green for "Ready", Gray for "Not Ready"

#### Dialog/Modal
- **On dark background**: `className="bg-gray-900 text-white border-white/20"`
- **Description text**: `className="text-white/70"`
- **Action buttons**: Use the same CTA gradient for primary actions

#### Avatar
- **Player colors**: `bg-gradient-to-br from-{color}-500 to-{color}-600`
- **Leaderboard**: `bg-gradient-to-br from-purple-500 to-pink-500`
- **Fallback**: `bg-transparent` with white icon/text

#### Progress Bar
- **Default**: Uses the `Progress` component from `ui/progress.tsx`
- **Custom fill**: Can use inline `div` with `bg-gradient-to-r from-yellow-400 to-orange-500` for matchmaking

### Game-Specific Patterns

#### Player Colors
- Red: `from-red-500 to-red-600`, `border-red-500`, `bg-red-500`
- Blue: `from-blue-500 to-blue-600`, `border-blue-500`, `bg-blue-500`
- Green: `from-green-500 to-green-600`, `border-green-500`, `bg-green-500`
- Yellow: `from-yellow-500 to-yellow-600`, `border-yellow-500`, `bg-yellow-500`

#### Economic Display
- **XLM Amounts**: Always use `.toFixed(2)` for display, yellow-400 color for amounts
- **Buy-in**: 0.2 XLM per player
- **Total Pot**: 0.8 XLM (4 players × 0.2 XLM)
- **Capture Reward**: 0.05 XLM per token captured
- **Platform Fee**: 5% (0.04 XLM)
- **Turn Timer**: 15 seconds with countdown and progress bar

#### Wallet Integration
- **Supported Wallets**: Freighter and Albedo (Stellar wallets)
- **Session Keys**: One-time authorization per session, 60-minute expiration
- **Mock Data**: Currently using mock wallet connection with simulated balance (100.5 XLM default)

### Responsive Design
- **Mobile-First**: All layouts should work on mobile and scale up
- **Game Board**: Uses `max-w-2xl mx-auto` to constrain width
- **Sidebar Layout**: `grid lg:grid-cols-12` with sidebar spans of 3 and center span of 6
- **Feature Grids**: `grid md:grid-cols-2 lg:grid-cols-4` for responsive columns
- **Touch Targets**: Ensure interactive elements are large enough for mobile (use `size="lg"` on mobile)

### Accessibility
- Use semantic HTML elements (header, main, nav, button, etc.)
- Provide `aria-label` on icon-only buttons
- Use `focus-visible` ring styles (handled by UI components)
- Ensure sufficient color contrast on all text
- Use `cursor-pointer` on interactive elements

### Performance
- Use `motion` animations sparingly and with `layout` animations where possible
- Avoid unnecessary re-renders by memoizing context values
- Keep component files focused and extract utilities
- Use `@` path alias for clean imports
