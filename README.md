# FoodieApp

A React Native CLI application for discovering amazing dishes from around the world.

## Features

- **Home Screen**: Overview of dish categories and featured items
- **Dish Listing**: Browse dishes with search and filter functionality
- **Dish Details**: Detailed view of individual dishes with ingredients and information
- **Profile**: User profile with preferences and settings
- **Navigation**: Seamless navigation between screens using React Navigation
- **State Management**: Global state management using React Context API
- **API Integration**: Axios-based API service for fetching dish data
- **Responsive Design**: Clean, responsive styling using React Native StyleSheet

## Tech Stack

- **React Native CLI** (v0.72.6)
- **React Navigation** (Stack + Bottom Tabs)
- **Axios** for API calls
- **React Context API** for state management
- **React Native StyleSheet** for styling

## Project Structure

```
FoodieApp/
├── src/
│   ├── components/          # Main screen components
│   │   ├── Home.js         # Home screen with categories and featured dishes
│   │   ├── List.js         # Dish listing with search and filters
│   │   ├── Details.js      # Dish detail screen
│   │   └── Profile.js      # User profile screen
│   ├── context/            # Context API for state management
│   │   └── AppContext.js   # Global app context
│   ├── services/           # API service layer
│   │   └── apiService.js   # Axios-based API calls
│   └── utils/              # Utility functions (if needed)
├── App.js                  # Main app component with navigation
├── package.json           # Dependencies and scripts
├── metro.config.js        # Metro bundler configuration
├── babel.config.js        # Babel configuration
└── README.md              # This file
```

## Installation & Setup

### Prerequisites

- Node.js (>= 16)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Steps

1. **Clone or download the project**
   ```bash
   cd FoodieApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **For iOS (macOS only)**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Start Metro bundler**
   ```bash
   npm start
   # or
   yarn start
   ```

5. **Run on Android**
   ```bash
   npm run android
   # or
   yarn android
   ```

6. **Run on iOS (macOS only)**
   ```bash
   npm run ios
   # or
   yarn ios
   ```

## API Integration

The app is designed to work with a REST API for dish data. Currently, it uses mock data that follows the provided API structure:

```javascript
{
  "categoryId": 1,
  "mealType": "MAIN COURSE",
  "type": "VEG",
  "description": "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
  "image": "image_url",
  "category": {
    "id": 1,
    "name": "North Indian",
    "image": "category_image_url",
    "isRecommendedForMealSuggestion": true
  },
  "dishType": "CURRY",
  "forChefit": true,
  "forParty": true,
  "nameHi": "",
  "nameBn": "",
  "id": 1,
  "name": "Kadhai Paneer"
}
```

### To integrate with your actual API:

1. Update the `BASE_URL` in `src/services/apiService.js`
2. Replace mock data calls with actual API endpoints
3. Modify the API functions as needed for your specific endpoints

## Available Scripts

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## Key Features

### Navigation
- Bottom tab navigation with Home, List, and Profile tabs
- Stack navigation for detailed views
- Seamless transitions between screens

### Search & Filtering
- Real-time search functionality
- Category-based filtering
- Filter indicators and active filter display

### State Management
- Centralized state using React Context API
- Loading states and error handling
- Efficient data management across components

### Responsive Design
- Clean, modern UI design
- Consistent styling across components
- Responsive layouts for different screen sizes

## Customization

### Colors
The app uses a consistent color scheme defined in the StyleSheet components:
- Primary: `#FF6B35`
- Background: `#FFFFFF`
- Text: `#333333`
- Light text: `#666666`
- Success: `#2E7D32`
- Error: `#C62828`

### Adding New Features
1. Create new components in `src/components/`
2. Add new API functions in `src/services/apiService.js`
3. Update context state and actions in `src/context/AppContext.js`
4. Add new navigation screens in `App.js`

## Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build issues**
   ```bash
   cd android && ./gradlew clean && cd ..
   npx react-native run-android
   ```

3. **iOS build issues**
   ```bash
   cd ios && pod install && cd ..
   npx react-native run-ios
   ```

4. **Package version conflicts**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For any issues or questions, please create an issue in the repository or contact the development team.

---

**Made with ❤️ for food lovers**
