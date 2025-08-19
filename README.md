# QPay Dashboard

A React-based payment management dashboard for handling QR codes, transactions, and settlements.

## Quick Start

bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

## Project Architecture

### Core Technologies
- React 18 with Hooks
- Context API for state management
- React Router for navigation
- React Icons for UI elements
- Axios for API requests


### Project Structure
```
src/
├── assets/
│   ├── css/        # Component-specific styles
│   └── img/        # Images and icons
├── components/     # Reusable components
│   ├── QRDisplay.jsx
│   ├── QRList.jsx
│   ├── StatusDropdown.jsx
│   └── SettlementModal.jsx
├── context/       # React Context providers
│   ├── SidebarContext.jsx
│   └── TransactionContext.jsx
└── pages/         # Route components
    ├── Home.jsx
    ├── QR.jsx
    └── History.jsx
```

### Design Patterns
1. **Component Prefix**: All CSS classes use `qp_` prefix for namespace isolation
2. **Context-based State**: Global state managed via Context API
3. **Compound Components**: Complex UI elements broken into smaller, reusable pieces
4. **Responsive Design**: Mobile-first approach with breakpoints

## Development Approach

### State Management
- Used React Context for global state (sidebar, transactions)
- Local state for component-specific needs
- Props drilling avoided through context

### Component Structure
- Presentational components for UI elements
- Container components for data fetching/logic
- Modal components for overlays

## Time Investment

Total Development Time: ~34 hours

Breakdown:
- Initial setup: 2 hours
- Core components: 12 hours
- State management: 8 hours
- Styling: 10 hours
- Testing/debugging: 2 hours

## Known Limitations

1. **Performance**
   - Large transaction lists might need virtualization
   - Image optimization pending for QR codes

2. **Features**
   - Offline support not implemented
   - Real-time updates missing

3. **Technical Debt**
   - Missing unit tests
   - CSS needs optimization
   - Type checking not implemented


## Environment Setup

Required Node.js version: >= 14.0.0

```bash
node -v  # Check Node version
npm -v   # Check NPM version
```

