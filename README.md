# 💰 Metal Prices App

A modern, professional React Native application for tracking precious metal prices in real-time. Built with Expo and featuring a sleek, intuitive user interface.

## ✨ Features

- **Live Price Tracking** - Real-time updates for Gold, Silver, Platinum, and Palladium
- **Modern UI/UX** - Professional design with gradient backgrounds and smooth animations
- **Interactive Cards** - Touch-responsive metal tiles with detailed information
- **Price Analytics** - View opening, closing prices and price changes
- **Pull to Refresh** - Easy data updates with swipe gesture
- **Cross-Platform** - Works on iOS, Android, and Web

## 🎨 Design Highlights

### Professional Theme System
- **Custom Color Palette** - Indigo primary colors with carefully chosen accent colors
- **Typography System** - Consistent font sizing and spacing throughout the app
- **Shadow System** - Multiple elevation levels for depth and hierarchy
- **Responsive Layout** - Adapts beautifully to different screen sizes

### Component Features
- **Animated Interactions** - Spring animations on touch for tactile feedback
- **Gradient Headers** - Eye-catching linear gradients for visual appeal
- **Status Indicators** - Color-coded badges showing price changes
- **Loading States** - Elegant loading indicators with messages
- **Error Handling** - User-friendly error messages with icons

## 🏗️ Tech Stack

- **Framework**: React Native with Expo
- **Routing**: Expo Router
- **UI Components**: Custom-built with React Native
- **Animations**: React Native Animated API
- **Gradients**: expo-linear-gradient
- **State Management**: React Hooks

## 📱 Screens

### Home Screen (Prices)
- Grid of metal price cards
- Live status indicator
- Stats bar showing active metals count
- Pull-to-refresh functionality

### Detail Screen
- Large price display with currency symbol
- Price change indicators (up/down with percentage)
- Market information cards
- Opening, closing, high, and low prices
- Last updated timestamp

### About Screen (Explore)
- App description and features
- Information about each metal
- Key features showcase
- App version and technical details

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd metal-prices-app
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Run on your preferred platform
```bash
npm run android  # For Android
npm run ios      # For iOS
npm run web      # For Web
```

## 📁 Project Structure

```
metal-prices-app/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Home screen (prices)
│   │   ├── explore.tsx    # About screen
│   │   └── _layout.tsx    # Tab layout config
│   └── app.js             # App entry point
├── components/            # Reusable components
│   └── MetalTile.js       # Metal price card component
├── constants/             # App constants
│   └── theme.ts           # Theme configuration
├── src/
│   ├── constants/        # Data constants
│   │   └── metals.js     # Metal definitions
│   ├── screens/          # Screen components
│   │   └── DetailScreen.js
│   └── services/         # API services
│       └── api.js        # Price fetching logic
└── assets/               # Images and static files
```

## 🎨 Theme Configuration

The app uses a comprehensive theme system located in `constants/theme.ts`:

- **Colors**: Primary, secondary, accent, and semantic colors
- **Typography**: Pre-defined text styles (h1-h4, body, caption)
- **Spacing**: Consistent spacing scale (xs to xxl)
- **Border Radius**: Standard corner radius values
- **Shadows**: Multiple shadow depths for elevation

## 🔧 Customization

### Adding New Metals

Edit `src/constants/metals.js`:

```javascript
export const METALS = [
  { 
    id: 'metal-id', 
    name: 'Metal Name', 
    purity: '999', 
    color: '#HEX',
    icon: '💎'
  },
  // ... more metals
];
```

### Changing Theme Colors

Edit `constants/theme.ts`:

```typescript
export const COLORS = {
  primary: '#6366F1',  // Your brand color
  // ... more colors
};
```

## 📊 API Integration

The app currently uses a simulated API in `src/services/api.js`. To integrate with a real API:

1. Replace the mock implementation in `fetchMetalPrice()`
2. Add your API endpoint and authentication
3. Update the data mapping to match your API response

## 🐛 Known Issues

- Module resolution for `@/src/constants/metals` may require path alias configuration
- Navigation prop is currently set to `null` in index.tsx (tab navigation context)

## 📝 Future Enhancements

- [ ] Real-time price updates via WebSocket
- [ ] Price charts and historical data
- [ ] Price alerts and notifications
- [ ] Multiple currency support
- [ ] Dark mode support
- [ ] Favorite metals feature
- [ ] Price comparison tools
- [ ] Export data functionality

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev/)
- Icons and design inspiration from modern fintech apps
- Metal price data simulation for demo purposes

---

**Built with ❤️ for metal investors**

© 2026 Metal Prices App
