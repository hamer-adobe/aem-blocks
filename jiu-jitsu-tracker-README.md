# 🥋 Jiu Jitsu Technique Tracker

A modern, user-friendly web application for tracking and organizing your Brazilian Jiu Jitsu techniques. Built with vanilla JavaScript, HTML, and CSS - no frameworks required!

## ✨ Features

### 📝 Technique Management
- **Add New Techniques**: Easily add techniques with detailed information
- **Edit Techniques**: Modify existing techniques through an intuitive modal interface
- **Delete Techniques**: Remove techniques you no longer need
- **Comprehensive Details**: Track technique name, position, submission status, YouTube links, source/instructor, and detailed notes

### 🔍 Filtering & Organization
- **Filter by Position**: Quickly find techniques for specific positions
- **Filter by Submission**: Separate submission techniques from transitions and escapes
- **Combined Filters**: Use multiple filters together for precise searches
- **Clear Filters**: Reset all filters with one click

### 📍 Position Management
- **Pre-loaded Positions**: Start with 12 common Jiu Jitsu positions
- **Add Custom Positions**: Create new positions as your training evolves
- **Delete Positions**: Remove unused positions (with safety warnings)
- **Automatic Sorting**: Positions are alphabetically organized

### 💾 Data Persistence & Backup
- **Local Storage**: All data automatically saves to your browser
- **Export to JSON**: Download your entire technique library as a backup
- **Import from JSON**: Restore data or transfer between devices
- **Data Validation**: Import process validates data before overwriting

### 🎨 Modern UI/UX
- **Beautiful Design**: Purple gradient theme with smooth animations
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Intuitive Interface**: Clean, organized layout with clear visual hierarchy
- **Color-Coded Badges**: Easy-to-scan technique metadata

## 📋 Default Positions

The tracker comes pre-loaded with these positions:
- Open Guard
- Spider Guard
- Closed Guard
- Guard Passing
- Half Guard Bottom
- Half Guard Top
- Mount
- Mount Escapes
- Back Control
- Back Escapes
- Side Control Top
- Side Control Escapes

## 🚀 Getting Started

### Installation

1. Download the three files:
   - `jiu-jitsu-tracker.html`
   - `jiu-jitsu-tracker.css`
   - `jiu-jitsu-tracker.js`

2. Place all three files in the same directory

3. Open `jiu-jitsu-tracker.html` in any modern web browser

That's it! No installation, no dependencies, no build process required.

### First Use

1. **Add Your First Technique**:
   - Fill in the technique name (required)
   - Select a position (required)
   - Choose if it's a submission (Yes/No)
   - Optionally add a YouTube link for reference
   - Add the source/instructor name
   - Include any notes about setup, key details, or tips

2. **Organize Positions**:
   - Use the default positions or add your own
   - Create position categories that match your training style

3. **Build Your Library**:
   - Add techniques as you learn them
   - Include details while they're fresh in your mind
   - Reference YouTube videos for visual reminders

## 💡 Usage Tips

### Effective Note-Taking
- Include key setup points
- Note common mistakes to avoid
- Record troubleshooting tips for when the technique doesn't work
- Add details about timing and pressure

### Source Tracking
- Record the instructor's name
- Add seminar or class information
- Track which training partners helped you understand the technique

### YouTube Links
- Link to technique demonstrations
- Reference instructional videos
- Connect to competition footage showing the technique in action

### Position Organization
- Create sub-categories if needed (e.g., "DLR Guard", "Butterfly Guard")
- Use descriptive names that make sense to you
- Keep position names consistent for better filtering

## 📊 Data Management

### Exporting Data
1. Click the "📥 Export to JSON" button in the header
2. A file named `jiujitsu-techniques-[date].json` will download
3. Store this file safely as a backup

### Importing Data
1. Click the "📤 Import from JSON" button
2. Select your previously exported JSON file
3. Review the confirmation dialog showing current vs. import counts
4. Confirm to replace your current data

**⚠️ Important**: Importing will replace ALL current data. Export first if you want to keep existing techniques!

### Browser Storage
- Data is stored in your browser's localStorage
- Data persists between sessions
- Clearing browser data will delete your techniques
- Regular exports are recommended for backup

## 🔧 Technical Details

### Browser Compatibility
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Uses HTML5 localStorage API
- No internet connection required after initial load

### File Structure
```
jiu-jitsu-tracker/
├── jiu-jitsu-tracker.html    # Main HTML structure
├── jiu-jitsu-tracker.css     # Styling and layout
└── jiu-jitsu-tracker.js      # Application logic
```

### Data Format
Techniques are stored as JSON objects with the following structure:
```json
{
  "id": 1234567890,
  "name": "Technique Name",
  "position": "Position Name",
  "submission": "yes|no",
  "youtubeLink": "https://...",
  "jiuJitsuSource": "Instructor Name",
  "notes": "Detailed notes...",
  "createdAt": "2025-10-29T...",
  "updatedAt": "2025-10-29T..."
}
```

## 🎯 Use Cases

### For Students
- Track techniques learned in class
- Organize competition preparation
- Build a personal technique database
- Review techniques before training

### For Instructors
- Create curriculum libraries
- Share technique collections with students
- Organize techniques by skill level
- Plan class content

### For Competitors
- Catalog competition-ready techniques
- Track position-specific strategies
- Build game plan references
- Analyze successful techniques

## 🔒 Privacy & Security

- **100% Local**: All data stays on your device
- **No Server**: No data is sent to external servers
- **No Tracking**: No analytics or tracking scripts
- **Offline Capable**: Works without internet connection
- **Your Data, Your Control**: Export and backup anytime

## 🐛 Troubleshooting

### Data Not Saving
- Ensure JavaScript is enabled in your browser
- Check that localStorage is not disabled
- Verify you're not in private/incognito mode (data won't persist)

### Can't See Techniques
- Check your active filters - clear them to see all techniques
- Ensure techniques were successfully added (check for error alerts)
- Try refreshing the page

### Import Failed
- Verify the JSON file is valid and exported from this application
- Check the file hasn't been manually edited
- Ensure the file includes both `positions` and `techniques` arrays

### Techniques Disappeared
- Check if browser data was cleared
- Verify you didn't accidentally import an empty dataset
- Check if you're using the same browser and not private mode

## 🚀 Future Enhancement Ideas

- Search functionality for technique names and notes
- Favorite/star techniques for quick access
- Difficulty ratings
- Success rate tracking
- Photo/video upload support
- Multiple categories/tags per technique
- Training log integration
- Cloud backup options
- Mobile app version

## 📄 License

This project is open source and free to use, modify, and distribute.

## 🤝 Contributing

Feel free to fork this project and add your own enhancements! Some ideas:
- Additional filtering options
- Different color themes
- Print-friendly layouts
- Additional data fields
- Integration with other training tools

## 📞 Support

For issues, questions, or suggestions:
- Review this README for troubleshooting tips
- Export your data regularly to prevent loss
- Test import/export functionality periodically

## 🙏 Acknowledgments

Built for the Jiu Jitsu community to help practitioners of all levels organize and track their technique development.

---

**Happy Training! 🥋**

*Remember: The best technique tracker is the one you actually use. Make it a habit to add techniques regularly, and you'll build an invaluable resource for your Jiu Jitsu journey.*




