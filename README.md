# 💧 Hydration Reminder

A clean, modern desktop application to help you stay hydrated throughout the day.

## Features

- **Smart Reminders**: Customizable notification intervals during working hours
- **Progress Tracking**: Visual progress bars and daily/weekly statistics
- **System Tray Integration**: Minimize to tray and quick access controls
- **Clean Interface**: Simple, intuitive design with dashboard and settings views
- **Data Persistence**: Your hydration log is saved locally
- **Cross-Platform**: Works on Windows, macOS, and Linux

## Screenshots

### Dashboard
- Real-time hydration tracking
- Progress visualization
- Quick-add buttons for different amounts
- Today's hydration log

### Settings
- Customizable reminder intervals (15 min - 2 hours)
- Working hours configuration
- App behavior preferences
- Test notification feature

## Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Setup
1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

### Development
Run in development mode:
```bash
npm run dev
```

### Build for Production
Build the application:
```bash
npm run build
```

Create distributable packages:
```bash
npm run dist
```

## Usage

1. **Starting the App**: Launch the application - it will appear in your system tray
2. **Logging Water**: Click "Drink Water" or use quick-add buttons for different amounts
3. **Viewing Progress**: Monitor your daily intake and progress toward your 2L goal
4. **Customizing Reminders**: Access Settings to adjust notification frequency and working hours
5. **System Tray**: Right-click the tray icon for quick actions

## Technical Details

- **Framework**: Electron with React
- **Main Process**: Node.js backend handling notifications and system integration
- **Renderer Process**: React frontend for the user interface
- **Data Storage**: Local storage for hydration logs and preferences
- **Notifications**: Native system notifications

## File Structure

```
src/
├── main/           # Electron main process
│   ├── main.js     # Main application logic
│   └── preload.js  # IPC bridge
├── renderer/       # React components
│   ├── components/ # UI components
│   └── hooks/      # Custom React hooks
├── App.js          # Main React component
└── index.js        # React entry point
```

## Customization

### Adding Custom Icons
Place your icons in the `assets/` directory:
- `icon.png` - Main app icon (256x256px)
- `tray-icon.png` - System tray icon (16x16px)

### Modifying Default Settings
Edit the `settings` object in `src/main/main.js` to change:
- Default reminder interval
- Working hours
- Daily hydration goal

## Contributing

This is a clean, modular codebase designed for easy extension. Key areas for enhancement:
- Additional notification types
- More detailed analytics
- Integration with health apps
- Custom hydration goals
- Multiple drink types

## License

MIT License - feel free to use and modify as needed!