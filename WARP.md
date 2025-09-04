# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Environment Setup
```bash
# Install dependencies
npm install

# iOS setup (macOS only)
cd ios && pod install && cd ..
```

### Development & Build
```bash
# Start Metro bundler
npm start

# Run on Android (requires Android Studio/emulator)
npm run android

# Run on iOS (macOS only - requires Xcode/simulator)
npm run ios

# Clean Metro cache (for bundler issues)
npx react-native start --reset-cache

# Clean Android build
cd android && ./gradlew clean && cd ..

# Clean and reinstall (for package conflicts)
rm -rf node_modules package-lock.json && npm install
```

### Code Quality
```bash
# Run ESLint
npm run lint

# Run tests
npm test
```

## Architecture Overview

### Core Structure
This is a React Native CLI application (v0.72.6) using a centralized state management pattern with React Context API.

**Navigation**: Hybrid navigation system with:
- Bottom Tab Navigator (main navigation between Home, List, Profile)
- Stack Navigators (for each tab with detail screens)
- Custom header implementations in each component

**State Management**: Centralized using React Context API (`src/context/AppContext.js`):
- Single reducer pattern with action types
- Global state for dishes, categories, filters, loading states
- Async actions for API integration with proper error handling

### Key Architectural Patterns

**Component Architecture**:
- Screen components in `src/components/` (Home, List, Details, Profile)
- Each screen handles its own styling and layout
- Context consumed via `useApp()` hook
- Navigation props passed through React Navigation

**Data Flow**:
1. API calls triggered through context actions
2. Actions dispatch to reducer to update global state
3. Components subscribe to state changes via context
4. UI re-renders automatically on state updates

**API Integration**:
- Service layer in `src/services/apiService.js` using Axios
- Currently uses mock data with simulated delays
- Structured for easy replacement with real API endpoints
- Error handling and loading states built-in

### State Shape
```javascript
{
  dishes: [],           // All available dishes
  categories: [],       // Dish categories
  currentDish: null,    // Currently selected dish
  loading: false,       // Global loading state
  error: null,         // Error messages
  searchQuery: '',     // Current search term
  selectedCategory: null, // Active category filter
  filteredDishes: []   // Filtered results
}
```

## Development Guidelines

### Adding New Screens
1. Create component in `src/components/`
2. Add to appropriate Stack Navigator in `App.js`
3. Use `useApp()` hook for state management
4. Follow existing styling patterns (consistent colors, spacing)

### API Integration
- Update `BASE_URL` in `src/services/apiService.js` when real API is available
- Replace mock functions with actual API calls
- Maintain existing function signatures for backward compatibility
- Mock data structure matches expected API response format

### State Management
- Add new actions to `AppContext.js` following existing pattern
- Define action types in `ActionTypes` object
- Implement reducer cases for new state changes
- Export actions through context provider

### Styling Conventions
- Primary color: `#FF6B35`
- Background: `#FFFFFF`
- Text colors: `#333333` (dark), `#666666` (medium), `#999999` (light)
- Use React Native StyleSheet for all styling
- Consistent spacing and border radius values throughout

### Component Patterns
- Use functional components with hooks
- Implement loading and error states in UI
- Handle navigation through props.navigation
- Use ScrollView for scrollable content with `showsVerticalScrollIndicator={false}`

### Testing Considerations
- Test components use context via `useApp()` hook
- Mock `apiService` for unit tests
- Test navigation flows between screens
- Verify state updates and API error handling

## React Native Specific Notes

### Dependencies
- **Navigation**: React Navigation v6 with Stack and Bottom Tab navigators
- **HTTP Client**: Axios for API calls
- **Storage**: AsyncStorage for local data persistence
- **Icons**: Currently using emoji icons (can be replaced with react-native-vector-icons)

### Platform Considerations
- iOS requires pod install after dependency changes
- Android requires proper SDK setup and emulator
- Vector icons configuration present in `react-native.config.js`
- Metro configuration uses default React Native setup

### Common Issues Resolution
- Metro bundler issues: Clear cache with `--reset-cache` flag
- Android build problems: Clean Gradle build
- Package conflicts: Remove node_modules and reinstall
- iOS issues: Clean and reinstall pods

### Performance Notes
- Images use placeholder fallbacks for better UX
- List rendering uses FlatList patterns where appropriate
- Mock API includes simulated delays for realistic testing
- Search and filter operations are optimized for responsiveness
