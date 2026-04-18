# Spearmint Editor

An educational code editor built with Electron, HTML, CSS, and JavaScript. Spearmint teaches you how to code by providing a VSCode-like interface with integrated live preview and learning materials.

## Features

- **VSCode-like Interface**: Familiar editor layout with sidebar, tabs, and status bar
- **Mint Green Accent**: Clean, modern design with mint green (#4ade80) as the primary accent color
- **Live Preview**: See your HTML/CSS changes in real-time on the right panel
- **Line Numbers**: Interactive line numbering for better code navigation
- **Learning Path**: Integrated learning modules for HTML, CSS, and JavaScript basics
- **File Explorer**: Simple file tree navigation
- **Tab Management**: Open multiple files with tab interface

## Project Structure

```
spearmint-editor/
├── main.js              # Electron main process
├── preload.js          # Security preload script
├── index.html          # Main UI
├── styles.css          # VSCode-inspired styling with mint green
├── app.js              # Editor functionality and preview logic
├── package.json        # Dependencies and scripts
└── README.md           # This file
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the Application**
   ```bash
   npm start
   ```

The Electron app will launch with the Spearmint editor interface.

### Building for Distribution

To build an executable:
```bash
npm run build
```

The built application will be in the `dist/` folder.

## Color Scheme

The editor uses a dark theme with mint green accents:

- **Primary Background**: `#1e1e1e`
- **Secondary Background**: `#252526`
- **Tertiary Background**: `#2d2d30`
- **Mint Primary**: `#4ade80`
- **Mint Dark**: `#22c55e`
- **Mint Light**: `#86efac`
- **Text Primary**: `#e0e0e0`
- **Text Secondary**: `#858585`

## Features in Development

- [ ] Real syntax highlighting
- [ ] Code execution and JavaScript evaluation
- [ ] File save/load functionality
- [ ] Multiple file editor support
- [ ] Code snippets library
- [ ] Interactive tutorials
- [ ] Terminal integration
- [ ] Git integration

## Usage

1. **Editing Code**: Click in the editor area and start typing
2. **Viewing Preview**: The right panel shows live HTML preview
3. **Learning**: Use the "Learning Path" section in the sidebar to access tutorials
4. **Switching Files**: Click on files in the Explorer to switch context
5. **Managing Tabs**: Click the × to close tabs, use the tab bar to switch between open files

## Keyboard Shortcuts

- `Tab`: Insert a tab character (2 spaces)
- `Ctrl/Cmd + S`: Save file (coming soon)
- `Ctrl/Cmd + N`: New file (coming soon)

## License

**Copyright (c) 2024 FERGUSON SOFTWARE SOLUTIONS, LLC. All Rights Reserved.**

This software is provided for testing purposes only. No part of this code may be modified, redistributed, or used for commercial purposes without explicit permission from the authors.

## Authors

Jakob Ferguson, Ferguson Software Solutions

---

**Happy Coding with Spearmint! 🌿**
