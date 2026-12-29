/**
 * @typedef {Object} DashboardSection
 * @property {string} id
 * @property {string} title
 * @property {string[]} widgetIds  Order of the widgets in this section
 */

/**
 * The part the backend stores as JSON.
 *
 * @typedef {Object} DashboardData
 * @property {number} version
 * @property {DashboardSection[]} sections
 * @property {import('../../widgets/types/widget.types.js').Widget[]} widgets
 */

/**
 * @typedef {Object} Dashboard
 * @property {number | null} id  null until it has been saved
 * @property {string} name
 * @property {string | null} description
 * @property {DashboardData} data
 */

export {}
