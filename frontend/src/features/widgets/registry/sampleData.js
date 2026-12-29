/** Example content, keyed by widget type. Used by the library previews and the mock dashboard. */
export const sampleData = {
  'stats-card': {
    value: '3h 24m',
    change: { direction: 'up', amount: '12%', label: 'vs. yesterday' },
    trend: [12, 18, 14, 11, 16, 20, 17, 15, 24, 26],
  },
  'line-chart': {
    unit: 'Tasks',
    points: [
      { label: 'Wed', value: 4 },
      { label: 'Thu', value: 6 },
      { label: 'Fri', value: 5 },
      { label: 'Sat', value: 2 },
      { label: 'Sun', value: 3 },
      { label: 'Mon', value: 6 },
      { label: 'Tue', value: 8 },
    ],
  },
  'bar-chart': {
    unit: 'Hours',
    points: [
      { label: 'Wed', value: 2.3 },
      { label: 'Thu', value: 2.8 },
      { label: 'Fri', value: 1.9 },
      { label: 'Sat', value: 1.2 },
      { label: 'Sun', value: 1.6 },
      { label: 'Mon', value: 3 },
      { label: 'Tue', value: 3.4 },
    ],
  },
  'pie-chart': {
    slices: [
      { label: 'Study', value: 45 },
      { label: 'Work', value: 30 },
      { label: 'Reading', value: 15 },
      { label: 'Planning', value: 10 },
    ],
  },
  table: {
    columns: ['Session', 'Type', 'Time'],
    rows: [
      ['Project proposal', 'Work', '1h 30m'],
      ['JavaScript basics', 'Study', '1h 10m'],
      ['Chapter 3', 'Reading', '44m'],
    ],
  },
  'task-list': {
    tasks: [
      { id: 'task-1', title: 'Review JavaScript basics', due: 'Today', done: false },
      { id: 'task-2', title: 'Finish project proposal', due: 'Today', done: false },
      { id: 'task-3', title: 'Read chapter 4', due: 'Tomorrow', done: false },
      { id: 'task-4', title: 'Plan next sprint', due: 'Thursday', done: false },
    ],
  },
  'goal-tracker': {
    goals: [
      { id: 'goal-1', title: 'Read 12 books', current: 5, target: 12, unit: 'books' },
      { id: 'goal-2', title: 'Finish React course', current: 18, target: 24, unit: 'lessons' },
      { id: 'goal-3', title: 'Run 100 km', current: 62, target: 100, unit: 'km' },
    ],
  },
  'habit-tracker': {
    habits: [
      { id: 'habit-1', title: 'Read 20 min', days: [true, true, true, true, true, false, true] },
      { id: 'habit-2', title: 'Exercise', days: [true, false, true, false, true, true, false] },
      { id: 'habit-3', title: 'Meditate', days: [true, true, false, true, true, true, true] },
    ],
  },
  weather: {
    icon: 'partly',
    temperature: 18,
    summary: 'Partly cloudy, high of 21°',
    forecast: [
      { label: 'Wed', icon: 'sun', high: 22 },
      { label: 'Thu', icon: 'sun', high: 23 },
      { label: 'Fri', icon: 'cloud', high: 19 },
      { label: 'Sat', icon: 'rain', high: 16 },
    ],
  },
}
