/**
 * Position and size in grid cells.
 *
 * @typedef {Object} WidgetLayout
 * @property {number} x
 * @property {number} y
 * @property {number} width   1 to 12 columns
 * @property {number} height
 */

/**
 * A widget placed on a dashboard. Matches the backend's Widget schema.
 *
 * @typedef {Object} Widget
 * @property {string} id
 * @property {string} type      A key in widgetRegistry
 * @property {string} title
 * @property {Object} settings  What the user configured
 * @property {WidgetLayout} layout
 * @property {*} [data]         What the widget displays
 */

/**
 * What the app knows about a type of widget.
 *
 * @typedef {Object} WidgetDefinition
 * @property {string} label
 * @property {string} description
 * @property {'data' | 'planning' | 'content'} category
 * @property {import('react').ComponentType} icon
 * @property {import('react').ComponentType<{ widget: Widget }>} component
 * @property {string} [frameClass]    Extra class for the widget's frame
 * @property {{ width: number, height: number }} defaultSize
 * @property {Object} defaultSettings
 * @property {import('../../editor/types/editor.types.js').SettingField[]} fields
 */

export {}
