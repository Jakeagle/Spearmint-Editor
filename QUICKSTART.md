# Quick Start Guide - Spearmint Editor

## Launching the Editor

### Step 1: Download
Download the version of Spearmint created for your operating system.

### Step 2: Run
- **Windows**: Double-click the `Spearmint-portable.exe` file.
- **Linux (Mint/Ubuntu)**: 
    1. Right-click the `.AppImage` file.
    2. Select **Properties** -> **Permissions**.
    3. Enable **"Allow executing file as program"**.
    4. Double-click the file to open.

### Step 3: Explore!
- **Open a File**: Use `Ctrl+O` to open an existing code file.
- **Open a Folder**: Use `Ctrl+K` to open your project directory and view it in the Explorer.
- **Start Coding**: Once a file is open, the editor and preview will sync with your work.

## What You'll See

The editor has three main sections:

1. **Left Sidebar** (250px): 
   - File explorer with sample files
   - Learning path with tutorials
   - Quick access to learning modules

2. **Center Editor** (main area):
   - Code editor with line numbers
   - Tab bar for multiple files
   - Tab key support (inserts 2 spaces)

3. **Right Panel** (350px):
   - Live preview of your active HTML file
   - Help and documentation tabs
   - Assistant panel for coding help

4. **Status Bar** (bottom):
   - Current line and column position
   - File encoding info
   - Language type

## Design Features

✨ **Mint Green Accent Color**: `#4ade80`
- Used for active tabs, file highlights, learning badges
- Creates a clean, modern look inspired by VS Code

🎨 **Dark Theme**:
- Primary background: `#1e1e1e` (dark gray-black)
- Professional coding environment
- Easy on the eyes for long coding sessions

## Next Steps

1. Open your project folder to see your full file structure in the Explorer
2. Add CSS with `<style>` tags in the HTML
3. Try different HTML elements and see them render live
4. Check the README.md for planned features

## File Structure

```
main.js           ← Electron app entry point
preload.js        ← Security bridge to main process
index.html        ← Main UI with editor layout
styles.css        ← VSCode-inspired dark theme
app.js            ← Editor functionality & live preview
package.json      ← Project config & dependencies
```

## Troubleshooting

**Issue: The app won't open on Linux**
- Ensure you have enabled "Execute" permissions in the file properties.

**Issue: Windows protected your PC**
- Since this is an early test build, you may need to click "More Info" and then "Run Anyway" on the Windows SmartScreen popup.

---

**Happy learning with Spearmint! 🌿**
