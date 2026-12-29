import { sampleData } from '../../widgets/registry/sampleData.js'

/**
 * The dashboard shown until a saved one is opened.
 * @type {import('../types/dashboard.types.js').Dashboard}
 */
export const mockDashboard = {
  id: null,
  name: 'My Dashboard',
  description: null,
  data: {
    version: 1,
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        widgetIds: ['greeting', 'focus-time', 'tasks-completed', 'productivity'],
      },
      { id: 'activity', title: 'Activity', widgetIds: ['weekly-activity', 'upcoming-tasks'] },
      { id: 'planning', title: 'Planning', widgetIds: ['calendar', 'focus-goal', 'quick-actions'] },
    ],
    widgets: [
      {
        id: 'greeting',
        type: 'greeting',
        title: 'Good morning!',
        settings: {
          icon: '👋',
          text: "Here's your productivity overview for today.",
          showDate: true,
        },
        layout: { x: 0, y: 0, width: 12, height: 2 },
      },
      {
        id: 'focus-time',
        type: 'stats-card',
        title: 'Focus Time',
        settings: { icon: 'clock', tone: 'accent', showTrend: true },
        layout: { x: 0, y: 2, width: 4, height: 2 },
        data: sampleData['stats-card'],
      },
      {
        id: 'tasks-completed',
        type: 'stats-card',
        title: 'Tasks Completed',
        settings: { icon: 'check', tone: 'green', showTrend: true },
        layout: { x: 4, y: 2, width: 4, height: 2 },
        data: {
          value: '8',
          change: { direction: 'up', amount: '2', label: 'vs. yesterday' },
          trend: [4, 6, 5, 5, 6, 7, 9, 8, 11, 13],
        },
      },
      {
        id: 'productivity',
        type: 'stats-card',
        title: 'Productivity',
        settings: { icon: 'trend', tone: 'orange', showTrend: true },
        layout: { x: 8, y: 2, width: 4, height: 2 },
        data: {
          value: '86%',
          change: { direction: 'up', amount: '4%', label: 'vs. yesterday' },
          trend: [70, 76, 74, 72, 80, 84, 79, 78, 85, 86],
        },
      },
      {
        id: 'weekly-activity',
        type: 'bar-chart',
        title: 'Weekly Activity',
        settings: {},
        layout: { x: 0, y: 4, width: 7, height: 4 },
        data: sampleData['bar-chart'],
      },
      {
        id: 'upcoming-tasks',
        type: 'task-list',
        title: 'Upcoming Tasks',
        settings: {},
        layout: { x: 7, y: 4, width: 5, height: 4 },
        data: sampleData['task-list'],
      },
      {
        id: 'calendar',
        type: 'calendar',
        title: 'Calendar',
        settings: {},
        layout: { x: 0, y: 8, width: 4, height: 4 },
      },
      {
        id: 'focus-goal',
        type: 'progress-bar',
        title: 'Keep going!',
        settings: {
          message: "You're close to your weekly focus goal.",
          current: 16,
          target: 20,
          unit: 'hours',
        },
        layout: { x: 4, y: 8, width: 4, height: 4 },
      },
      {
        id: 'quick-actions',
        type: 'quick-actions',
        title: 'Quick Actions',
        settings: {},
        layout: { x: 8, y: 8, width: 4, height: 4 },
      },
    ],
  },
}
