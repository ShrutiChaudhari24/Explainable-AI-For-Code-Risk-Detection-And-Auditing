# Explainable AI for Code Risk Detection and Auditing

A modern, professional dashboard UI for AI-powered code security analysis with transparent explanations.

## Features

- **Modern Landing Page**: Clean design with dark/light mode support
- **Code Input**: Drag & drop file upload with syntax highlighting
- **Risk Detection**: Comprehensive security vulnerability scanning
- **Explainable AI**: Clear explanations for why risks are flagged
- **Analytics Dashboard**: Visual insights with charts and trends
- **Audit Reports**: Export reports in PDF, Excel, and HTML formats
- **Responsive Design**: Works seamlessly on desktop and mobile

## Tech Stack

- **React 18** with TypeScript
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Lucide React** for icons
- **React Router** for navigation

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── LandingPage.tsx      # Landing page with hero section
│   ├── Dashboard.tsx        # Main dashboard with navigation
│   ├── CodeInput.tsx        # Code editor and file upload
│   ├── RiskResults.tsx      # Risk detection results with charts
│   ├── Explainability.tsx   # XAI explanations and code highlighting
│   ├── AnalyticsDashboard.tsx # Analytics with visualizations
│   └── AuditReport.tsx     # Report generation and export
├── contexts/
│   └── ThemeContext.tsx     # Dark/light mode management
└── App.tsx                  # Main app component
```

## Key Features Implemented

### 1. Landing Page
- Professional hero section with project branding
- Feature highlights with icons
- Call-to-action buttons for navigation
- Dark/light mode toggle

### 2. Code Input Section
- Drag & drop file upload support
- Code editor with syntax highlighting
- Support for multiple programming languages
- File validation and error handling

### 3. Risk Detection Results
- Summary cards with key metrics
- Interactive charts (pie, bar, area)
- Filterable and searchable risk table
- Severity-based color coding

### 4. Explainability Section
- Expandable risk details
- Code snippet highlighting
- Plain-English explanations
- Exploit scenarios and recommended fixes
- AI confidence scores

### 5. Analytics Dashboard
- Key performance indicators
- Trend analysis over time
- Risk concentration heatmap
- Category distribution charts
- Time range filtering

### 6. Audit Report Generation
- Multiple export formats (PDF, Excel, HTML)
- Comprehensive risk summaries
- Detailed findings and recommendations
- Report preview functionality

### 7. User Controls
- Dark/light mode toggle
- Responsive sidebar navigation
- Search and filter capabilities
- Mobile-friendly design

## Styling & Animations

- **TailwindCSS** for utility-first styling
- **Custom CSS classes** for consistent design
- **Framer Motion** for smooth animations
- **Responsive design** for all screen sizes
- **Dark mode support** with system preference detection

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for your own applications.
