git add .# 🎯 Customer Segmentation Application

A modern, production-ready web application for creating and managing customer segments with custom schemas. Built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS**.

![Next.js](https://img.shields.io/badge/Next.js-15.5.6-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.1.0-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8?logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 🎨 Core Functionality

- **Create Custom Segments** - Build audience segments with multiple schema criteria
- **Schema Management** - Use predefined or create custom schema fields
- **Local Storage** - Persistent data storage in browser
- **Search & Filter** - Quickly find segments by name
- **Export Segments** - Download segments as JSON files
- **Dark Mode** - Full theme support with automatic detection

### 🎯 User Experience

- **Accessible UI** - WCAG 2.1 Level AA compliant
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Real-time Validation** - Instant feedback on form inputs
- **Smooth Animations** - Polished transitions and interactions
- **Color-coded Categories** - Visual indicators for schema types
  - 🟢 User Traits
  - 🔴 Group Traits
  - 🟣 Custom Schemas

### 💻 Technical Excellence

- **Type-safe** - Full TypeScript coverage
- **Modular Architecture** - Reusable utilities and hooks
- **Zero Build Errors** - Clean ESLint and TypeScript compilation
- **Production Ready** - Optimized for performance

## 🚀 Quick Start

### Prerequisites

- Node.js 20.x or higher
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/AbhishekGampa/segmentuser.git
cd segmentuser

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
abhishek/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── segments/          # Segments page
│   │       └── page.tsx
│   ├── components/            # React components
│   │   ├── CustomSchemaModal.tsx
│   │   ├── SegmentSaver.tsx
│   │   └── ThemeSwitcher.tsx
│   ├── contexts/              # React contexts
│   │   └── ThemeContext.tsx
│   └── utils/                 # Utility modules
│       ├── constants.ts       # App constants
│       ├── helpers.ts         # Helper functions
│       ├── hooks.ts           # Custom React hooks
│       ├── localStorage.ts    # Storage operations
│       └── validation.ts      # Validation logic
├── public/                    # Static assets
├── package.json
└── README.md
```

## 🎨 Usage Guide

### Creating a Segment

1. **Click "Create New Segment"** on the home page
2. **Enter a segment name** (e.g., "High Value Customers")
3. **Select schemas** to build your query:
   - Choose from predefined schemas
   - Or create custom schema fields
4. **Click "Save the Segment"** to store it

### Managing Custom Schemas

1. **Click "Create custom schema"** in the segment modal
2. **Enter schema details**:
   - Label: Display name (e.g., "Company Size")
   - Value: Field identifier (e.g., "company_size")
   - Category: User Trait, Group Trait, or Custom
3. **Save** to use it in segments

### Viewing & Managing Segments

- **View All** - See all saved segments in a table
- **Search** - Filter segments by name
- **Export** - Download segment as JSON
- **Delete** - Remove unwanted segments

## 🛠️ Technology Stack

| Technology         | Purpose                         |
| ------------------ | ------------------------------- |
| **Next.js 15**     | React framework with App Router |
| **React 19**       | UI library with latest features |
| **TypeScript**     | Type-safe JavaScript            |
| **Tailwind CSS 4** | Utility-first CSS framework     |
| **React Icons**    | Icon library (Feather icons)    |
| **Local Storage**  | Browser-based data persistence  |

## 🔧 Utilities & Hooks

### Custom Hooks

```typescript
import { useSegments, useCustomSchemas, useDebounce } from "@/utils/hooks";

// Manage segments with auto-refresh
const { segments, deleteSegment, refreshSegments } = useSegments();

// Manage custom schemas
const { customSchemas, addCustomSchema } = useCustomSchemas();

// Debounce search input
const debouncedSearch = useDebounce(searchQuery, 300);
```

### Validation

```typescript
import { validateSegmentName, validateSchemas } from "@/utils/validation";

const result = validateSegmentName(name, existingNames);
if (!result.isValid) {
  console.error(result.error);
}
```

### Helpers

```typescript
import { formatDate, downloadJSON, copyToClipboard } from "@/utils/helpers";

// Format dates
const formatted = formatDate(segment.created_at);

// Export data
downloadJSON(segment, segment.segment_name);

// Copy to clipboard
await copyToClipboard(JSON.stringify(segment));
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] Create a new segment
- [ ] Add multiple schemas
- [ ] Create custom schema
- [ ] Search segments
- [ ] Export segment
- [ ] Delete segment
- [ ] Switch themes
- [ ] Test responsiveness

### Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## ♿ Accessibility

- **WCAG 2.1 Level AA** compliant
- **Keyboard navigation** fully supported
- **Screen reader** friendly
- **Color contrast** ratios exceed 4.5:1
- **Focus indicators** clearly visible

## 📝 Documentation

Additional documentation files:

- `CODE_IMPROVEMENTS.md` - Technical implementation details
- `IMPROVEMENTS_COMPARISON.md` - Visual before/after comparisons
- `ENHANCEMENT_SUMMARY.md` - Complete enhancement summary
- `COLOR_GUIDE.md` - Color and contrast guidelines

## 🚀 Deployment

### Vercel (Recommended)

The easiest way to deploy your Next.js app:

1. Push your code to GitHub
2. Import your repository to [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Your app will be deployed with a production URL

### Other Platforms

This app can also be deployed to:

- **Netlify** - Automatic deployments from Git
- **Railway** - Full-stack deployment platform
- **Heroku** - Cloud platform with Node.js support
- **DigitalOcean** - App Platform for containerized apps

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Abhishek Gampa**

- GitHub: [@AbhishekGampa](https://github.com/AbhishekGampa)
- Repository: [segmentuser](https://github.com/AbhishekGampa/segmentuser)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Inspired by modern SaaS customer segmentation tools

## 📞 Support

For issues, questions, or suggestions:

- Open an [issue](https://github.com/AbhishekGampa/segmentuser/issues) on GitHub
- Check the documentation files in the repository
- Review inline code comments

---

**Made with ❤️ using Next.js and React**

⭐ **Star this repo if you find it helpful!**
