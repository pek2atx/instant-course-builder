# Instant Course Builder Prototype

A React-based prototype for building training courses with AI-assisted content generation and flow management.

## Features

- **Brief Input**: Structured form for course topic, audience, learning goals, and supplemental documents
- **Course Builder**: Edit AI-generated content including avatar intro, knowledge checks, and scenarios
- **Flow Editor**: Visual course sequence with branching logic, loops, and node management
- **Course Preview**: Preview frozen content and flow before LMS export

## Tech Stack

- React 18
- React Router 6
- Tailwind CSS 3
- Vite 5

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Open browser to `http://localhost:5173`

## Project Structure

```
src/
  ├── components/
  │   └── Layout.jsx          # Navigation and page layout
  ├── pages/
  │   ├── Brief.jsx            # Course brief input form
  │   ├── Builder.jsx          # Course content builder
  │   ├── Flow.jsx             # Flow editor with visual logic
  │   └── Preview.jsx          # Course preview and export
  ├── App.jsx                  # Router setup
  ├── main.jsx                 # Application entry point
  └── index.css                # Tailwind imports and global styles
```

## Usage

1. **Brief**: Fill in course details and click "Generate Drafts"
2. **Builder**: Edit AI-generated content for intro, questions, and scenarios
3. **Flow**: Configure branching logic and freeze the flow when ready
4. **Preview**: Review frozen content and export for LMS

## Notes

- All data is stored in localStorage (no backend)
- File uploads are simulated
- AI content generation uses placeholder data
- Export functionality is a placeholder for SCORM/xAPI package generation
