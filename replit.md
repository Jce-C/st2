# Estadística Descriptiva - Uniguajira

## Overview
This is a web-based statistical analysis tool developed as a final project for the Statistics and Probability course at Universidad de La Guajira. The application allows users to analyze both quantitative and qualitative data, generating comprehensive statistical reports with visualizations.

**Current State:** Fully functional static web application running on Python HTTP server.

## Recent Changes
- **2025-01-18**: Initial Replit setup
  - Configured Python 3.11 for serving static files
  - Created workflow to run on port 5000
  - Added placeholder assets for images and videos
  - Set up HTTP server with cache-control headers for development

## Project Architecture

### Technology Stack
- **Frontend**: Pure HTML, CSS, JavaScript
- **Styling**: Tailwind CSS (CDN)
- **Charts**: Chart.js with plugins (zoom, boxplot)
- **UI Components**: SweetAlert2 for modals/toasts
- **File Processing**: XLSX.js for Excel file reading
- **Math Rendering**: MathJax for formulas
- **PDF Export**: jsPDF with autotable plugin
- **Server**: Python 3.11 HTTP server (development)

### File Structure
```
.
├── index.html              # Main application page
├── css/
│   └── style.css          # Custom styles and animations
├── js/
│   ├── main.js            # Core application logic and UI handlers
│   ├── statistics.js      # Statistical calculation functions
│   └── charts.js          # Chart.js visualization logic
├── assets/
│   ├── imag/              # Images (logo, backgrounds)
│   └── videos/            # Background videos for dark/light mode
└── server.py              # Python HTTP server with cache control
```

### Key Features
1. **Data Input Methods**:
   - Manual entry (comma/space/newline separated)
   - File upload (CSV, TXT, Excel, JSON sessions)
   - Demo data generator

2. **Data Type Detection**:
   - Automatic detection of quantitative vs qualitative data
   - User confirmation dialog for detected type
   - Support for discrete/continuous quantitative data
   - Support for nominal/ordinal qualitative data

3. **Statistical Calculations**:
   - **Quantitative**: Mean, median, mode, range, variance, standard deviation
   - **Qualitative**: Mode, frequency distribution, category analysis
   - **Ordinal**: Median calculation for ordered categories
   - Population vs Sample calculations (n-1 vs N)

4. **Visualizations**:
   - Frequency histogram (with zoom/pan)
   - Pie/doughnut chart
   - Box plot for quantitative data
   - Interactive charts with tooltips

5. **Additional Features**:
   - Dark/light mode toggle
   - Performance mode (disable videos)
   - Session save/load/export (JSON)
   - PDF report export
   - Formula explanations with MathJax
   - Responsive design

### Development Details
- **Port Configuration**: Frontend runs on 0.0.0.0:5000
- **Cache Control**: Disabled for development (no-cache headers)
- **CDN Dependencies**: All libraries loaded from CDN (no local packages)

## Course Information
- **Institution**: Universidad de La Guajira
- **Faculty**: Facultad de Ingeniería
- **Course**: Estadística y Probabilidad
- **Instructor**: William C. Gutierrez
- **Group**: E2
- **Development Team**:
  - Jhon Mindiola (0182410099)
  - Yeleinys Gomez (0182410068)
- **Location**: Riohacha, 2025

## User Preferences
None recorded yet.

## Notes
- Assets (images/videos) are currently placeholders - original files should be added for full functionality
- Application is fully client-side; no backend database required
- All calculations performed in browser JavaScript
