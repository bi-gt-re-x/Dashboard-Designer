# Dashboard Designer

A customizable dashboard builder that lets users create personalized dashboards by adding, arranging, and configuring widgets in a flexible workspace.

## Overview

Dashboard Designer is a frontend-focused project exploring dynamic UI composition, component architecture, state management, and interactive layouts.

The goal is to give users control over how their information is displayed. Instead of being restricted to a predefined dashboard, users can build their own workspace using customizable widgets and layouts.

## Planned Features

### Dashboard Management
- Create, rename, duplicate, and delete dashboards
- Switch between multiple dashboards
- Start from predefined dashboard templates
- Save dashboard configurations

### Widget System
- Add and remove widgets from a widget library
- Duplicate existing widgets
- Configure individual widget settings
- Support multiple widget types, such as:
  - Statistics cards
  - Charts and graphs
  - Task lists
  - Calendars
  - Progress trackers
  - Goal trackers
  - Text and notes

### Dashboard Editor
- Drag and drop widgets across the dashboard
- Resize and reposition widgets
- Select widgets to customize their properties
- Configure widget appearance and data
- Preview the finished dashboard

### Customization
- Customize widget titles and descriptions
- Adjust colors and visual settings
- Configure chart types and displayed metrics
- Switch between light and dark themes
- Use templates as starting points for new dashboards

### Data Persistence
- Save dashboard configurations locally
- Restore dashboards when reopening the application
- Support importing and exporting dashboard configurations

## Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS

**Planned Libraries**
- Zustand — dashboard and editor state management
- dnd-kit — drag-and-drop interactions
- Recharts — charts and data visualization
- Lucide React — icons
- Zod — configuration validation

*The technology stack may evolve as the project develops.*

## Development Roadmap

- [ ] Build the main editor interface
- [ ] Create the widget library
- [ ] Implement dynamic widget rendering
- [ ] Add and remove widgets
- [ ] Implement widget selection and customization
- [ ] Add drag-and-drop functionality
- [ ] Implement widget resizing
- [ ] Add dashboard templates
- [ ] Implement local persistence
- [ ] Add undo and redo functionality
- [ ] Improve responsiveness and accessibility
- [ ] Add automated tests

## Project Goals

This project is intended to strengthen practical software engineering skills through the development of a more complex interactive application.

Key areas of focus include:
- Component-based architecture
- Reusable and configurable components
- Type-safe data modeling
- State management
- Drag-and-drop and resizing interactions
- Data serialization and persistence
- Testing and application reliability

## Getting Started

### Prerequisites
- Node.js
- npm

### Installation

```bash
git clone <repository-url>
cd <project-folder>
npm install
```

### Run the Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## Project Status

**Currently in development.**

Features and functionality are being implemented incrementally. The initial focus is on building the dashboard editor and establishing a flexible widget architecture.