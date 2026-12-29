import {
  Calendar,
  ChartColumn,
  ChartLine,
  ChartPie,
  Clock,
  CloudSun,
  Flame,
  Hand,
  Image,
  ListChecks,
  RectangleEllipsis,
  SquareActivity,
  Table,
  Target,
  Timer,
  Type,
  Zap,
} from 'lucide-react'

import BarChartWidget from '../components/BarChartWidget.jsx'
import CalendarWidget from '../components/CalendarWidget.jsx'
import ClockWidget from '../components/ClockWidget.jsx'
import CountdownWidget from '../components/CountdownWidget.jsx'
import GoalTrackerWidget from '../components/GoalTrackerWidget.jsx'
import GreetingWidget from '../components/GreetingWidget.jsx'
import HabitTrackerWidget from '../components/HabitTrackerWidget.jsx'
import ImageWidget from '../components/ImageWidget.jsx'
import LineChartWidget from '../components/LineChartWidget.jsx'
import PieChartWidget from '../components/PieChartWidget.jsx'
import ProgressBarWidget from '../components/ProgressBarWidget.jsx'
import QuickActionsWidget from '../components/QuickActionsWidget.jsx'
import StatsCardWidget from '../components/StatsCardWidget.jsx'
import TableWidget from '../components/TableWidget.jsx'
import TaskListWidget from '../components/TaskListWidget.jsx'
import TextBlockWidget from '../components/TextBlockWidget.jsx'
import WeatherWidget from '../components/WeatherWidget.jsx'
import { sampleData } from './sampleData.js'

export const WIDGET_CATEGORIES = [
  { value: 'data', label: 'Data' },
  { value: 'planning', label: 'Planning' },
  { value: 'content', label: 'Content' },
]

/**
 * Every widget type the app knows. To add one: write its component, then add an
 * entry here. The library, the canvas and the properties panel pick it up.
 *
 * TODO: add range, data source and metric fields to the data widgets once they
 * load real data.
 *
 * @type {Record<string, import('../types/widget.types.js').WidgetDefinition>}
 */
export const widgetRegistry = {
  // ---------- Data ----------
  'stats-card': {
    label: 'Stats Card',
    description: 'Show one number and how it is changing.',
    category: 'data',
    icon: SquareActivity,
    component: StatsCardWidget,
    frameClass: 'stat',
    defaultSize: { width: 4, height: 2 },
    defaultSettings: { icon: 'clock', tone: 'accent', showTrend: true },
    fields: [
      { key: 'icon', label: 'Icon', control: 'select', options: ['clock', 'check', 'trend'] },
      {
        key: 'tone',
        label: 'Color',
        control: 'select',
        options: ['accent', 'green', 'orange', 'blue', 'pink'],
      },
      { key: 'showTrend', label: 'Show trend line', control: 'toggle' },
    ],
  },
  'line-chart': {
    label: 'Line Chart',
    description: 'Show a trend over time.',
    category: 'data',
    icon: ChartLine,
    component: LineChartWidget,
    frameClass: 'widget--wide',
    defaultSize: { width: 6, height: 4 },
    defaultSettings: {},
    fields: [],
  },
  'bar-chart': {
    label: 'Bar Chart',
    description: 'Compare values side by side.',
    category: 'data',
    icon: ChartColumn,
    component: BarChartWidget,
    frameClass: 'widget--wide',
    defaultSize: { width: 7, height: 4 },
    defaultSettings: {},
    fields: [],
  },
  'pie-chart': {
    label: 'Pie Chart',
    description: 'Show how a total splits into categories.',
    category: 'data',
    icon: ChartPie,
    component: PieChartWidget,
    frameClass: 'widget--half',
    defaultSize: { width: 4, height: 4 },
    defaultSettings: {},
    fields: [],
  },
  'progress-bar': {
    label: 'Progress Bar',
    description: 'Track progress toward one target.',
    category: 'data',
    icon: RectangleEllipsis,
    component: ProgressBarWidget,
    frameClass: 'widget--half',
    defaultSize: { width: 4, height: 4 },
    defaultSettings: {
      message: "You're close to your weekly focus goal.",
      current: 16,
      target: 20,
      unit: 'hours',
    },
    fields: [
      { key: 'message', label: 'Message', control: 'text' },
      { key: 'current', label: 'Current', control: 'number' },
      { key: 'target', label: 'Target', control: 'number' },
      { key: 'unit', label: 'Unit', control: 'text' },
    ],
  },
  table: {
    label: 'Table',
    description: 'List structured information in rows.',
    category: 'data',
    icon: Table,
    component: TableWidget,
    frameClass: 'widget--wide',
    defaultSize: { width: 6, height: 3 },
    defaultSettings: {},
    fields: [],
  },

  // ---------- Planning ----------
  'task-list': {
    label: 'Task List',
    description: 'See and check off your tasks.',
    category: 'planning',
    icon: ListChecks,
    component: TaskListWidget,
    frameClass: 'widget--wide',
    defaultSize: { width: 5, height: 4 },
    defaultSettings: {},
    fields: [],
  },
  calendar: {
    label: 'Calendar',
    description: 'See the month at a glance.',
    category: 'planning',
    icon: Calendar,
    component: CalendarWidget,
    frameClass: 'widget--half',
    defaultSize: { width: 4, height: 4 },
    defaultSettings: {},
    fields: [],
  },
  'goal-tracker': {
    label: 'Goal Tracker',
    description: 'Follow several goals at once.',
    category: 'planning',
    icon: Target,
    component: GoalTrackerWidget,
    frameClass: 'widget--half',
    defaultSize: { width: 4, height: 4 },
    defaultSettings: {},
    fields: [],
  },
  'habit-tracker': {
    label: 'Habit Tracker',
    description: 'Check off habits you repeat.',
    category: 'planning',
    icon: Flame,
    component: HabitTrackerWidget,
    frameClass: 'widget--wide',
    defaultSize: { width: 5, height: 3 },
    defaultSettings: {},
    fields: [],
  },
  countdown: {
    label: 'Countdown',
    description: 'Count down to an event.',
    category: 'planning',
    icon: Timer,
    component: CountdownWidget,
    frameClass: 'widget--half',
    defaultSize: { width: 4, height: 2 },
    defaultSettings: { target: '2027-05-12T09:00' },
    fields: [{ key: 'target', label: 'Date and time', control: 'datetime-local' }],
  },

  // ---------- Content ----------
  greeting: {
    label: 'Greeting',
    description: 'Open the dashboard with a welcome message.',
    category: 'content',
    icon: Hand,
    component: GreetingWidget,
    frameClass: 'widget--plain greeting',
    defaultSize: { width: 12, height: 2 },
    defaultSettings: {
      icon: '👋',
      text: "Here's your productivity overview for today.",
      showDate: true,
    },
    fields: [
      { key: 'text', label: 'Text', control: 'textarea' },
      { key: 'icon', label: 'Emoji', control: 'text' },
      { key: 'showDate', label: 'Show date', control: 'toggle' },
    ],
  },
  'text-block': {
    label: 'Text Block',
    description: 'Add a note.',
    category: 'content',
    icon: Type,
    component: TextBlockWidget,
    defaultSize: { width: 4, height: 2 },
    defaultSettings: { text: 'Focus on finishing the proposal before starting anything new.' },
    fields: [{ key: 'text', label: 'Text', control: 'textarea' }],
  },
  image: {
    label: 'Image',
    description: 'Show a picture.',
    category: 'content',
    icon: Image,
    component: ImageWidget,
    frameClass: 'image-widget',
    defaultSize: { width: 4, height: 3 },
    defaultSettings: { url: '/sample-image.svg', alt: 'Hills at dusk under a low sun' },
    fields: [
      { key: 'url', label: 'Image address', control: 'text' },
      { key: 'alt', label: 'Description for screen readers', control: 'text' },
    ],
  },
  clock: {
    label: 'Clock',
    description: 'Show the current time.',
    category: 'content',
    icon: Clock,
    component: ClockWidget,
    frameClass: 'widget--half',
    defaultSize: { width: 4, height: 2 },
    defaultSettings: { use24Hour: false },
    fields: [{ key: 'use24Hour', label: 'Use 24-hour time', control: 'toggle' }],
  },
  weather: {
    label: 'Weather',
    description: 'Show conditions and a short forecast.',
    category: 'content',
    icon: CloudSun,
    component: WeatherWidget,
    frameClass: 'widget--half',
    defaultSize: { width: 4, height: 3 },
    defaultSettings: {},
    fields: [],
  },
  'quick-actions': {
    label: 'Quick Actions',
    description: 'Keep shortcuts to common tasks close by.',
    category: 'content',
    icon: Zap,
    component: QuickActionsWidget,
    frameClass: 'widget--wide',
    defaultSize: { width: 4, height: 4 },
    defaultSettings: {},
    fields: [],
  },
}

/** The definition for a type, or undefined if the app doesn't know it. */
export function getWidgetDefinition(type) {
  return Object.hasOwn(widgetRegistry, type) ? widgetRegistry[type] : undefined
}

/** [type, definition] pairs in a category whose name contains the search text. */
export function findWidgets(category, search = '') {
  const text = search.trim().toLowerCase()
  return Object.entries(widgetRegistry).filter(
    ([, definition]) =>
      (category === 'all' || definition.category === category) &&
      definition.label.toLowerCase().includes(text),
  )
}

/** A widget of this type with example content, for the library previews. */
export function createSampleWidget(type) {
  const { label, defaultSettings, defaultSize } = widgetRegistry[type]
  return {
    id: `sample-${type}`,
    type,
    title: label,
    settings: defaultSettings,
    layout: { x: 0, y: 0, ...defaultSize },
    data: sampleData[type],
  }
}
