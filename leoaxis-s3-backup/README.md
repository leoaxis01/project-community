# Leoaxis Learning Resources Dashboard

A simple and straightforward learning platform by **Leoaxis Technologies Pvt Ltd** for accessing educational materials.

## 🎯 Features

- **Simple Interface**: Clean, easy-to-use design
- **Category Filtering**: Filter resources by type (Notes, Labs, Presentations, Quizzes, Games)
- **Search Functionality**: Find resources quickly
- **Responsive Design**: Works on all devices
- **Direct Access**: Click to open resources immediately

## 📁 Structure

```
leoaxis-learning-dashboard/
├── index.html                 # Main dashboard
├── content/                   # Learning materials
│   ├── aws-ec2-notes.html
│   ├── python-basics-notes.html
│   ├── database-design-notes.html
│   ├── networking-fundamentals-notes.html
│   ├── aws-s3-lab.html
│   └── coding-game.html
├── assets/
│   └── data/
│       └── resources.json     # Resource data
└── README.md
```

## 🚀 Getting Started

1. **Start a web server** in the project directory:
   ```bash
   python -m http.server 8000
   ```

2. **Open your browser** and go to `http://localhost:8000`

3. **Browse resources** by category or use the search function

## 📚 Resource Categories

- **📝 Notes**: Study materials and documentation
- **🔬 Labs**: Hands-on practical exercises  
- **📊 Presentations**: Visual learning materials
- **🎯 Quizzes**: Interactive knowledge tests
- **🎮 Games**: Fun learning activities

## ✏️ Adding New Resources

Edit `assets/data/resources.json` and add new entries:

```json
{
  "id": 16,
  "title": "Your Resource Title",
  "description": "Brief description of the resource",
  "type": "notes|labs|presentations|quizzes|games",
  "icon": "📚",
  "url": "content/your-resource.html",
  "topic": "Your Topic"
}
```

## 🌐 Deployment

### GitHub Pages
1. Push to GitHub repository
2. Enable Pages in repository settings
3. Access at `https://username.github.io/repository-name`

### Netlify
1. Drag folder to netlify.com
2. Get instant URL

### Traditional Hosting
1. Upload files to web server
2. Ensure proper file permissions

## 🎨 Customization

### Colors
Edit the CSS in `index.html` to change colors:
- Primary: `#2c3e50`
- Secondary: `#3498db`
- Success: `#27ae60`

### Content
- Add new HTML files in the `content/` folder
- Update `resources.json` with new entries
- Follow the existing HTML structure for consistency

## 📞 Support

**Leoaxis Technologies Pvt Ltd**
- Built for educational excellence
- Simple, effective learning solutions

## 📄 License

© 2024 Leoaxis Technologies Pvt Ltd. All rights reserved.

---

**Simple. Effective. Educational.**