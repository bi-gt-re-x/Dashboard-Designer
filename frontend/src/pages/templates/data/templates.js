export const TEMPLATE_CATEGORIES = [
  { value: 'productivity', label: 'Productivity' },
  { value: 'work', label: 'Work' },
  { value: 'education', label: 'Education' },
  { value: 'personal', label: 'Personal' },
]

/** Shorthand for one widget: its type, then its layout in grid cells. */
const place = (type, x, y, width, height) => ({ type, layout: { x, y, width, height } })

export const templates = [
  {
    id: 'student',
    name: 'Student Dashboard',
    description: 'Classes, assignments and study hours for the semester.',
    category: 'education',
    tone: 'blue',
    widgets: [
      place('calendar', 0, 0, 5, 4),
      place('task-list', 5, 0, 7, 4),
      place('bar-chart', 0, 4, 8, 3),
      place('countdown', 8, 4, 4, 3),
    ],
  },
  {
    id: 'productivity',
    name: 'Productivity Dashboard',
    description: 'Focus time, tasks and your week in one daily view.',
    category: 'productivity',
    tone: 'accent',
    widgets: [
      place('stats-card', 0, 0, 4, 2),
      place('stats-card', 4, 0, 4, 2),
      place('stats-card', 8, 0, 4, 2),
      place('bar-chart', 0, 2, 7, 4),
      place('task-list', 7, 2, 5, 4),
    ],
  },
  {
    id: 'minimal',
    name: 'Minimal Dashboard',
    description: 'One headline number, one short list. Nothing else.',
    category: 'productivity',
    tone: 'accent',
    widgets: [place('stats-card', 2, 0, 8, 2), place('task-list', 2, 2, 8, 3)],
  },
  {
    id: 'habits',
    name: 'Habit Tracking Dashboard',
    description: 'Your habits, two key numbers and a long-term trend.',
    category: 'personal',
    tone: 'green',
    widgets: [
      place('habit-tracker', 0, 0, 8, 4),
      place('stats-card', 8, 0, 4, 2),
      place('stats-card', 8, 2, 4, 2),
      place('line-chart', 0, 4, 12, 2),
    ],
  },
  {
    id: 'goals',
    name: 'Goal Tracking Dashboard',
    description: 'See how close you are to each goal, and what is next.',
    category: 'personal',
    tone: 'orange',
    widgets: [
      place('goal-tracker', 0, 0, 6, 4),
      place('progress-bar', 6, 0, 6, 4),
      place('task-list', 0, 4, 12, 3),
    ],
  },
  {
    id: 'planning',
    name: 'Weekly Planning Dashboard',
    description: 'Lay out the week, then track what is left.',
    category: 'productivity',
    tone: 'pink',
    widgets: [
      place('calendar', 0, 0, 4, 4),
      place('task-list', 4, 0, 8, 4),
      place('text-block', 0, 4, 6, 2),
      place('progress-bar', 6, 4, 6, 2),
    ],
  },
  {
    id: 'developer',
    name: 'Developer Dashboard',
    description: 'Coding time, open issues and sprint progress.',
    category: 'work',
    tone: 'blue',
    widgets: [
      place('bar-chart', 0, 0, 8, 3),
      place('task-list', 8, 0, 4, 6),
      place('line-chart', 0, 3, 4, 3),
      place('progress-bar', 4, 3, 4, 3),
    ],
  },
  {
    id: 'finance',
    name: 'Personal Finance',
    description: 'Balances, monthly spending and savings goals.',
    category: 'personal',
    tone: 'green',
    widgets: [
      place('line-chart', 0, 0, 8, 3),
      place('pie-chart', 8, 0, 4, 3),
      place('goal-tracker', 0, 3, 4, 3),
      place('table', 4, 3, 8, 3),
    ],
  },
  {
    id: 'projects',
    name: 'Project Management',
    description: 'Track work and upcoming deadlines.',
    category: 'work',
    tone: 'pink',
    widgets: [
      place('task-list', 0, 0, 4, 5),
      place('task-list', 4, 0, 4, 5),
      place('task-list', 8, 0, 4, 5),
      place('countdown', 0, 5, 12, 2),
    ],
  },
  {
    id: 'analytics',
    name: 'Analytics Dashboard',
    description: 'Traffic, conversion and trends for a product or site.',
    category: 'work',
    tone: 'orange',
    widgets: [
      place('stats-card', 0, 0, 4, 2),
      place('stats-card', 4, 0, 4, 2),
      place('stats-card', 8, 0, 4, 2),
      place('line-chart', 0, 2, 8, 4),
      place('pie-chart', 8, 2, 4, 4),
    ],
  },
]
