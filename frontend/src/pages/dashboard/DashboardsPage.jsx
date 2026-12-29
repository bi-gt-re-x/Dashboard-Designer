import { LayoutGrid, Plus, ServerOff } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [version, setVersion] = useState({
      "version": 1,
      "name": "My Dashboard",
      "appearance": { "theme": "dark", "accent": "purple", "gap": 26 },
      "widgets": [
        {
          "id": "widget-1",
          "type": "stats-card",
          "title": "Focus Time",
          "settings": { "metric": "focus_time", "period": "weekly" },
          "layout": { "x": 0, "y": 2, "width": 4, "height": 2 }
        }
      ]
    });

  return (
    <div className="dashboard">
      <div className="app">
        <aside className="sidebar">
          <div className="brand">
            <svg className="brand__mark" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
              <path d="M9 2h9a8 8 0 0 1 0 16h-5v-5h5a3 3 0 0 0 0-6H9a2 2 0 0 0-2 2v13a4 4 0 0 1-4 4V8a6 6 0 0 1 6-6z"/>
            </svg>
            Dashboard Studio
          </div>

          <nav className="nav" aria-label="Main">
            <a className="nav__link" href="index.html">
              <svg className="icon" aria-hidden="true"><use href="#icon-dashboard"></use></svg>
              Dashboard
            </a>
            <a className="nav__link" href="dashboards.html" aria-current="page">
              <svg className="icon" aria-hidden="true"><use href="#icon-grid"></use></svg>
              All Dashboards
            </a>
            <a className="nav__link" href="widgets.html">
              <svg className="icon" aria-hidden="true"><use href="#icon-widgets"></use></svg>
              Widgets
            </a>
            <a className="nav__link" href="templates.html">
              <svg className="icon" aria-hidden="true"><use href="#icon-template"></use></svg>
              Templates
            </a>
            <a className="nav__link" href="settings.html">
              <svg className="icon" aria-hidden="true"><use href="#icon-settings"></use></svg>
              Settings
            </a>
          </nav>
        </aside>
        <header className="topbar">
          <h1 className="topbar__title">All Dashboards</h1>
          <div className="topbar__actions">
            <button className="button" type="button" command="show-modal" commandfor="import-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-upload"></use></svg> Import</button>
            <button className="button button--primary" type="button" command="show-modal" commandfor="new-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-plus"></use></svg> New Dashboard</button>
          </div>
        </header>

        <main className="main">
          <div className="page">
            <div className="page__toolbar">
              <label className="search"><svg className="icon" aria-hidden="true"><use href="#icon-search"></use></svg><input className="input" type="search" placeholder="Search dashboards" aria-label="Search dashboards" /></label>
              <select className="select" id="sort" aria-label="Sort by"><option>Recently edited</option><option>Name</option><option>Date created</option></select>
            </div>
            <div className="cards">
              <article className="card">
                <svg className="thumb" style={{"--tone": "var(--accent)"}} viewBox="0 0 320 180" aria-hidden="true"><use href="#thumb-productivity"></use></svg>
                <div className="card__body">
                  <div className="card__title">
                    <h3><a href="index.html">My Dashboard</a></h3>
                    <button className="icon-button" type="button" aria-label="My Dashboard actions" title="My Dashboard actions" popovertarget="dashboard-menu"><svg className="icon" aria-hidden="true"><use href="#icon-more"></use></svg></button>
                  </div>
                  <p className="card__meta">9 widgets · Edited just now <span className="badge badge--accent">Opens at start</span></p>
                </div>
              </article>

              <article className="card">
                <svg className="thumb" style={{"--tone": "var(--blue)"}} viewBox="0 0 320 180" aria-hidden="true"><use href="#thumb-student"></use></svg>
                <div className="card__body">
                  <div className="card__title">
                    <h3><a href="index.html">Spring Semester</a></h3>
                    <button className="icon-button" type="button" aria-label="Spring Semester actions" title="Spring Semester actions" popovertarget="dashboard-menu"><svg className="icon" aria-hidden="true"><use href="#icon-more"></use></svg></button>
                  </div>
                  <p className="card__meta">7 widgets · Edited yesterday</p>
                </div>
              </article>

              <article className="card">
                <svg className="thumb" style={{"--tone": "var(--green)"}} viewBox="0 0 320 180" aria-hidden="true"><use href="#thumb-habits"></use></svg>
                <div className="card__body">
                  <div className="card__title">
                    <h3><a href="index.html">Daily Habits</a></h3>
                    <button className="icon-button" type="button" aria-label="Daily Habits actions" title="Daily Habits actions" popovertarget="dashboard-menu"><svg className="icon" aria-hidden="true"><use href="#icon-more"></use></svg></button>
                  </div>
                  <p className="card__meta">4 widgets · Edited Apr 26</p>
                </div>
              </article>

              <article className="card">
                <svg className="thumb" style={{"--tone": "var(--pink)"}} viewBox="0 0 320 180" aria-hidden="true"><use href="#thumb-developer"></use></svg>
                <div className="card__body">
                  <div className="card__title">
                    <h3><a href="index.html">Side Project</a></h3>
                    <button className="icon-button" type="button" aria-label="Side Project actions" title="Side Project actions" popovertarget="dashboard-menu"><svg className="icon" aria-hidden="true"><use href="#icon-more"></use></svg></button>
                  </div>
                  <p className="card__meta">6 widgets · Edited Apr 24</p>
                </div>
              </article>

              <article className="card">
                <svg className="thumb" style={{"--tone": "var(--orange)"}} viewBox="0 0 320 180" aria-hidden="true"><use href="#thumb-finance"></use></svg>
                <div className="card__body">
                  <div className="card__title">
                    <h3><a href="index.html">Monthly Budget</a></h3>
                    <button className="icon-button" type="button" aria-label="Monthly Budget actions" title="Monthly Budget actions" popovertarget="dashboard-menu"><svg className="icon" aria-hidden="true"><use href="#icon-more"></use></svg></button>
                  </div>
                  <p className="card__meta">5 widgets · Edited Apr 21</p>
                </div>
              </article>

              <button className="card card--new" type="button" command="show-modal" commandfor="new-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-plus"></use></svg> New Dashboard</button>
            </div>
          </div>
        </main>
      </div>


      <div className="menu" id="dashboard-menu" popover>
        <a className="menu__item" href="index.html"><svg className="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg> Open</a>
        <button className="menu__item" type="button" command="show-modal" commandfor="rename-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-pencil"></use></svg> Rename</button>
        <button className="menu__item" type="button"><svg className="icon" aria-hidden="true"><use href="#icon-duplicate"></use></svg> Duplicate</button>
        <button className="menu__item" type="button"><svg className="icon" aria-hidden="true"><use href="#icon-check"></use></svg> Open at Start</button>
        <div className="menu__separator"></div>
        <button className="menu__item" type="button" command="show-modal" commandfor="save-template"><svg className="icon" aria-hidden="true"><use href="#icon-bookmark"></use></svg> Save as Template</button>
        <button className="menu__item" type="button" command="show-modal" commandfor="export-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-download"></use></svg> Export</button>
        <div className="menu__separator"></div>
        <button className="menu__item menu__item--danger" type="button" command="show-modal" commandfor="delete-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-trash"></use></svg> Delete</button>
      </div>

      <dialog className="dialog" id="new-dashboard" aria-labelledby="new-dashboard-title" closedby="any">
        <header className="dialog__header">
          <h2 id="new-dashboard-title">New dashboard</h2>
          <button className="icon-button" type="button" aria-label="Close" title="Close" command="close" commandfor="new-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-close"></use></svg></button>
        </header>
        <form method="dialog">
          <div className="dialog__body">
            <div className="field">
              <label className="field__label" for="new-name">Name</label>
              <input className="input" id="new-name" type="text" placeholder="e.g. Spring semester" required />
            </div>
            <div className="field">
              <label className="field__label" for="new-description">Description</label>
              <input className="input" id="new-description" type="text" placeholder="Optional" />
            </div>
            <fieldset className="field">
              <legend className="field__label">Start with</legend>
              <div className="options">
                <label className="option"><input type="radio" name="new-start" checked /><span><strong>Blank dashboard</strong> <span className="hint">An empty grid.</span></span></label>
                <label className="option"><input type="radio" name="new-start" /><span><strong>A template</strong> <span className="hint">Choose from 10 ready-made layouts.</span></span></label>
                <label className="option"><input type="radio" name="new-start" /><span><strong>A copy of My Dashboard</strong> <span className="hint">Same widgets, layout and appearance.</span></span></label>
              </div>
            </fieldset>
          </div>
          <footer className="dialog__footer">
            <button className="button" type="button" command="close" commandfor="new-dashboard">Cancel</button>
            <button className="button button--primary" type="submit">Create Dashboard</button>
          </footer>
        </form>
      </dialog>

      <dialog className="dialog" id="rename-dashboard" aria-labelledby="rename-dashboard-title" closedby="any">
        <header className="dialog__header">
          <h2 id="rename-dashboard-title">Rename dashboard</h2>
          <button className="icon-button" type="button" aria-label="Close" title="Close" command="close" commandfor="rename-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-close"></use></svg></button>
        </header>
        <form method="dialog">
          <div className="dialog__body">
            <div className="field">
              <label className="field__label" for="rename-name">Name</label>
              <input className="input" id="rename-name" type="text" value="My Dashboard" required />
            </div>
          </div>
          <footer className="dialog__footer">
            <button className="button" type="button" command="close" commandfor="rename-dashboard">Cancel</button>
            <button className="button button--primary" type="submit">Rename</button>
          </footer>
        </form>
      </dialog>

      <dialog className="dialog" id="save-template" aria-labelledby="save-template-title" closedby="any">
        <header className="dialog__header">
          <h2 id="save-template-title">Save as template</h2>
          <button className="icon-button" type="button" aria-label="Close" title="Close" command="close" commandfor="save-template"><svg className="icon" aria-hidden="true"><use href="#icon-close"></use></svg></button>
        </header>
        <form method="dialog">
          <div className="dialog__body">
            <div className="field">
              <label className="field__label" for="template-name">Template name</label>
              <input className="input" id="template-name" type="text" value="My Dashboard template" required />
            </div>
            <div className="field">
              <label className="field__label" for="template-description">Description</label>
              <input className="input" id="template-description" type="text" placeholder="Optional" />
            </div>
            <div className="field">
              <label className="field__label" for="template-category">Category</label>
              <select className="select" id="template-category"><option>Productivity</option><option>Education</option><option>Work</option><option>Personal</option></select>
            </div>
            <label className="checkbox"><input type="checkbox" /> Include widget data, not just the layout</label>
          </div>
          <footer className="dialog__footer">
            <button className="button" type="button" command="close" commandfor="save-template">Cancel</button>
            <button className="button button--primary" type="submit">Save Template</button>
          </footer>
        </form>
      </dialog>

      <dialog className="dialog" id="import-dashboard" aria-labelledby="import-dashboard-title" closedby="any">
        <header className="dialog__header">
          <h2 id="import-dashboard-title">Import dashboard</h2>
          <button className="icon-button" type="button" aria-label="Close" title="Close" command="close" commandfor="import-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-close"></use></svg></button>
        </header>
        <form method="dialog">
          <div className="dialog__body">
            <label className="dropzone"><svg className="icon" aria-hidden="true"><use href="#icon-upload"></use></svg><strong>Choose a file or drop it here</strong><span className="hint">A .json file exported from Dashboard Studio</span><input className="visually-hidden" type="file" accept=".json,application/json" /></label>
            <div className="field">
              <label className="field__label" for="import-json">Or paste the configuration</label>
              <textarea className="input input--code" id="import-json" rows="4" placeholder='{ "version": 1, "name": "…", "widgets": [] }'></textarea>
            </div>
            <div className="options">
              <label className="option"><input type="radio" name="import-as" checked /><span><strong>Add as a new dashboard</strong> <span className="hint">Your current dashboards stay as they are.</span></span></label>
              <label className="option"><input type="radio" name="import-as" /><span><strong>Replace the current dashboard</strong> <span className="hint">A version is saved first so you can go back.</span></span></label>
            </div>
          </div>
          <footer className="dialog__footer">
            <button className="button" type="button" command="close" commandfor="import-dashboard">Cancel</button>
            <button className="button button--primary" type="submit">Import</button>
          </footer>
        </form>
      </dialog>

      <dialog className="dialog dialog--wide" id="export-dashboard" aria-labelledby="export-dashboard-title" closedby="any">
        <header className="dialog__header">
          <h2 id="export-dashboard-title">Export dashboard</h2>
          <button className="icon-button" type="button" aria-label="Close" title="Close" command="close" commandfor="export-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-close"></use></svg></button>
        </header>
        <form method="dialog">
          <div className="dialog__body">
            <div className="checkbox-list">
              <label className="checkbox"><input type="checkbox" checked /> Widgets and layout</label>
              <label className="checkbox"><input type="checkbox" checked /> Appearance</label>
              <label className="checkbox"><input type="checkbox" /> Widget data</label>
            </div>
            <pre className="code" tabindex="0" aria-label="Configuration preview">
              {version}
            </pre> 
          </div>
          <footer className="dialog__footer">
            <button className="button" type="button" command="close" commandfor="export-dashboard">Cancel</button>
            <button className="button" type="button"><svg className="icon" aria-hidden="true"><use href="#icon-copy"></use></svg> Copy</button>
            <button className="button button--primary" type="submit">Download JSON</button>
          </footer>
        </form>
      </dialog>

      <dialog className="dialog" id="delete-dashboard" aria-labelledby="delete-dashboard-title" closedby="any">
        <header className="dialog__header">
          <h2 id="delete-dashboard-title">Delete this dashboard?</h2>
          <button className="icon-button" type="button" aria-label="Close" title="Close" command="close" commandfor="delete-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-close"></use></svg></button>
        </header>
        <form method="dialog">
          <div className="dialog__body">
            <p>Its widgets, layout and saved versions will be removed. This can't be undone. Export it first if you might want it back.</p>
          </div>
          <footer className="dialog__footer">
            <button className="button" type="button" command="close" commandfor="delete-dashboard">Cancel</button>
            <button className="button button--danger" type="submit">Delete Dashboard</button>
          </footer>
        </form>
      </dialog>

      <svg className="icon-sprite" aria-hidden="true">
        <symbol id="icon-dashboard" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></symbol>
        <symbol id="icon-grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></symbol>
        <symbol id="icon-widgets" viewBox="0 0 24 24"><rect x="14" y="3" width="7" height="7" rx="1"/><path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3"/></symbol>
        <symbol id="icon-template" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="9" height="7" rx="1"/><rect x="16" y="14" width="5" height="7" rx="1"/></symbol>
        <symbol id="icon-settings" viewBox="0 0 24 24"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></symbol>
        <symbol id="icon-upload" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></symbol>
        <symbol id="icon-plus" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></symbol>
        <symbol id="icon-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>
        <symbol id="icon-more" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></symbol>
        <symbol id="icon-arrow" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></symbol>
        <symbol id="icon-pencil" viewBox="0 0 24 24"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></symbol>
        <symbol id="icon-duplicate" viewBox="0 0 24 24"><path d="M15 12v6"/><path d="M12 15h6"/><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></symbol>
        <symbol id="icon-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></symbol>
        <symbol id="icon-bookmark" viewBox="0 0 24 24"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></symbol>
        <symbol id="icon-download" viewBox="0 0 24 24"><path d="M12 15V3"/><path d="m7 10 5 5 5-5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></symbol>
        <symbol id="icon-trash" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/></symbol>
        <symbol id="icon-close" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>
        <symbol id="icon-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></symbol>
        <symbol id="thumb-student" viewBox="0 0 320 180">
          <rect className="thumb-block" x="16" y="16" width="130" height="92" rx="6"/><rect className="thumb-ink" x="26.0" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="41.7" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="57.4" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="73.1" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="88.9" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="104.6" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="120.3" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="26.0" y="44.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="41.7" y="44.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="57.4" y="44.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="73.1" y="44.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="88.9" y="44.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="104.6" y="44.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="120.3" y="44.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="26.0" y="63.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="41.7" y="63.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="57.4" y="63.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="73.1" y="63.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="88.9" y="63.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="104.6" y="63.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="120.3" y="63.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="26.0" y="81.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="41.7" y="81.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="57.4" y="81.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="73.1" y="81.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="88.9" y="81.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="104.6" y="81.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="120.3" y="81.5" width="7" height="7" rx="2"/>
          <rect className="thumb-block" x="155" y="16" width="149" height="92" rx="6"/><circle className="thumb-tone" cx="168" cy="30.0" r="3"/><rect className="thumb-ink" x="177" y="28.0" width="103.5" height="4" rx="2"/><circle className="thumb-tone" cx="168" cy="46.0" r="3"/><rect className="thumb-ink" x="177" y="44.0" width="74.8" height="4" rx="2"/><circle className="thumb-tone" cx="168" cy="62.0" r="3"/><rect className="thumb-ink" x="177" y="60.0" width="92" height="4" rx="2"/><circle className="thumb-tone" cx="168" cy="78.0" r="3"/><rect className="thumb-ink" x="177" y="76.0" width="63.3" height="4" rx="2"/><circle className="thumb-tone" cx="168" cy="94.0" r="3"/><rect className="thumb-ink" x="177" y="92.0" width="86.2" height="4" rx="2"/>
          <rect className="thumb-block" x="16" y="117" width="190" height="47" rx="6"/><rect className="thumb-tone" x="32.8" y="144.2" width="20.4" height="10.8" rx="2"/><rect className="thumb-tone" x="66.8" y="133.4" width="20.4" height="21.6" rx="2"/><rect className="thumb-tone" x="100.8" y="138.8" width="20.4" height="16.2" rx="2"/><rect className="thumb-tone" x="134.8" y="128" width="20.4" height="27" rx="2"/><rect className="thumb-tone" x="168.8" y="141.5" width="20.4" height="13.5" rx="2"/>
          <rect className="thumb-block" x="215" y="117" width="89" height="47" rx="6"/><rect className="thumb-ink" x="224" y="126" width="31.15" height="4" rx="2"/><rect className="thumb-tone" x="224" y="136" width="44.5" height="8" rx="2"/>
        </symbol>
        <symbol id="thumb-productivity" viewBox="0 0 320 180">
          <rect className="thumb-block" x="16" y="16" width="90" height="36" rx="6"/><rect className="thumb-ink" x="25" y="25" width="31.5" height="4" rx="2"/><rect className="thumb-tone" x="25" y="35" width="45" height="8" rx="2"/>
          <rect className="thumb-block" x="115" y="16" width="90" height="36" rx="6"/><rect className="thumb-ink" x="124" y="25" width="31.5" height="4" rx="2"/><rect className="thumb-tone" x="124" y="35" width="45" height="8" rx="2"/>
          <rect className="thumb-block" x="214" y="16" width="90" height="36" rx="6"/><rect className="thumb-ink" x="223" y="25" width="31.5" height="4" rx="2"/><rect className="thumb-tone" x="223" y="35" width="45" height="8" rx="2"/>
          <rect className="thumb-block" x="16" y="61" width="172" height="103" rx="6"/><rect className="thumb-tone" x="30.3" y="113.5" width="13" height="41.5" rx="2"/><rect className="thumb-tone" x="52.1" y="96.9" width="13" height="58.1" rx="2"/><rect className="thumb-tone" x="73.8" y="117.7" width="13" height="37.4" rx="2"/><rect className="thumb-tone" x="95.5" y="80.3" width="13" height="74.7" rx="2"/><rect className="thumb-tone" x="117.2" y="101.0" width="13" height="54.0" rx="2"/><rect className="thumb-tone" x="138.9" y="130.1" width="13" height="24.9" rx="2"/><rect className="thumb-tone" x="160.6" y="121.8" width="13" height="33.2" rx="2"/>
          <rect className="thumb-block" x="197" y="61" width="107" height="103" rx="6"/><circle className="thumb-tone" cx="210" cy="78.4" r="3"/><rect className="thumb-ink" x="219" y="76.4" width="65.7" height="4" rx="2"/><circle className="thumb-tone" cx="210" cy="101.1" r="3"/><rect className="thumb-ink" x="219" y="99.1" width="47.5" height="4" rx="2"/><circle className="thumb-tone" cx="210" cy="123.9" r="3"/><rect className="thumb-ink" x="219" y="121.9" width="58.4" height="4" rx="2"/><circle className="thumb-tone" cx="210" cy="146.6" r="3"/><rect className="thumb-ink" x="219" y="144.6" width="40.2" height="4" rx="2"/>
        </symbol>
        <symbol id="thumb-habits" viewBox="0 0 320 180">
          <rect className="thumb-block" x="16" y="16" width="188" height="100" rx="6"/><rect className="thumb-ink" x="26.0" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="50.0" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="74.0" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="98.0" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="122.0" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="146.0" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="170.0" y="26.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="26.0" y="46.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="50.0" y="46.5" width="7" height="7" rx="2"/><rect className="thumb-tone" x="74.0" y="46.5" width="7" height="7" rx="2"/><rect className="thumb-tone" x="98.0" y="46.5" width="7" height="7" rx="2"/><rect className="thumb-tone" x="122.0" y="46.5" width="7" height="7" rx="2"/><rect className="thumb-tone" x="146.0" y="46.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="170.0" y="46.5" width="7" height="7" rx="2"/><rect className="thumb-tone" x="26.0" y="67.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="50.0" y="67.0" width="7" height="7" rx="2"/><rect className="thumb-ink" x="74.0" y="67.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="98.0" y="67.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="122.0" y="67.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="146.0" y="67.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="170.0" y="67.0" width="7" height="7" rx="2"/><rect className="thumb-tone" x="26.0" y="87.5" width="7" height="7" rx="2"/><rect className="thumb-tone" x="50.0" y="87.5" width="7" height="7" rx="2"/><rect className="thumb-tone" x="74.0" y="87.5" width="7" height="7" rx="2"/><rect className="thumb-ink" x="98.0" y="87.5" width="7" height="7" rx="2"/><rect className="thumb-tone" x="122.0" y="87.5" width="7" height="7" rx="2"/><rect className="thumb-tone" x="146.0" y="87.5" width="7" height="7" rx="2"/><rect className="thumb-tone" x="170.0" y="87.5" width="7" height="7" rx="2"/>
          <rect className="thumb-block" x="213" y="16" width="91" height="46" rx="6"/><rect className="thumb-ink" x="222" y="25" width="31.85" height="4" rx="2"/><rect className="thumb-tone" x="222" y="35" width="45.5" height="8" rx="2"/>
          <rect className="thumb-block" x="213" y="70" width="91" height="46" rx="6"/><rect className="thumb-ink" x="222" y="79" width="31.85" height="4" rx="2"/><rect className="thumb-tone" x="222" y="89" width="45.5" height="8" rx="2"/>
          <rect className="thumb-block" x="16" y="125" width="288" height="39" rx="6"/><polyline className="thumb-line" points="26,150 71,146 115,147 160,143 205,141 249,142 294,137"/>
        </symbol>
        <symbol id="thumb-developer" viewBox="0 0 320 180">
          <rect className="thumb-block" x="16" y="16" width="188" height="72" rx="6"/><rect className="thumb-tone" x="29.4" y="63.4" width="10.1" height="15.6" rx="2"/><rect className="thumb-tone" x="46.2" y="47.8" width="10.1" height="31.2" rx="2"/><rect className="thumb-tone" x="63.0" y="68.6" width="10.1" height="10.4" rx="2"/><rect className="thumb-tone" x="79.8" y="37.4" width="10.1" height="41.6" rx="2"/><rect className="thumb-tone" x="96.6" y="53.0" width="10.1" height="26.0" rx="2"/><rect className="thumb-tone" x="113.4" y="32.2" width="10.1" height="46.8" rx="2"/><rect className="thumb-tone" x="130.2" y="58.2" width="10.1" height="20.8" rx="2"/><rect className="thumb-tone" x="147.0" y="42.6" width="10.1" height="36.4" rx="2"/><rect className="thumb-tone" x="163.8" y="50.4" width="10.1" height="28.6" rx="2"/><rect className="thumb-tone" x="180.6" y="63.4" width="10.1" height="15.6" rx="2"/>
          <rect className="thumb-block" x="213" y="16" width="91" height="148" rx="6"/><circle className="thumb-tone" cx="226" cy="33.3" r="3"/><rect className="thumb-ink" x="235" y="31.3" width="51.3" height="4" rx="2"/><circle className="thumb-tone" cx="226" cy="56.0" r="3"/><rect className="thumb-ink" x="235" y="54.0" width="37.1" height="4" rx="2"/><circle className="thumb-tone" cx="226" cy="78.7" r="3"/><rect className="thumb-ink" x="235" y="76.7" width="45.6" height="4" rx="2"/><circle className="thumb-tone" cx="226" cy="101.3" r="3"/><rect className="thumb-ink" x="235" y="99.3" width="31.4" height="4" rx="2"/><circle className="thumb-tone" cx="226" cy="124.0" r="3"/><rect className="thumb-ink" x="235" y="122.0" width="42.8" height="4" rx="2"/><circle className="thumb-tone" cx="226" cy="146.7" r="3"/><rect className="thumb-ink" x="235" y="144.7" width="51.3" height="4" rx="2"/>
          <rect className="thumb-block" x="16" y="97" width="90" height="67" rx="6"/><polyline className="thumb-line" points="26,140 49,126 73,130 96,112"/>
          <rect className="thumb-block" x="115" y="97" width="89" height="67" rx="6"/><rect className="thumb-ink" x="125" y="104.0" width="27.6" height="4" rx="2"/><rect className="thumb-item" x="125" y="112.0" width="69" height="5" rx="2"/><rect className="thumb-tone" x="125" y="112.0" width="55.2" height="5" rx="2"/><rect className="thumb-ink" x="125" y="132.5" width="27.6" height="4" rx="2"/><rect className="thumb-item" x="125" y="140.5" width="69" height="5" rx="2"/><rect className="thumb-tone" x="125" y="140.5" width="34.5" height="5" rx="2"/>
        </symbol>
        <symbol id="thumb-finance" viewBox="0 0 320 180">
          <rect className="thumb-block" x="16" y="16" width="188" height="84" rx="6"/><polyline className="thumb-line" points="26,77 54,68 82,71 110,55 138,58 166,42 194,32"/>
          <rect className="thumb-block" x="213" y="16" width="91" height="84" rx="6"/><circle className="thumb-track" cx="258.5" cy="58.0" r="28.0"/><circle className="thumb-ring" cx="258.5" cy="58.0" r="28.0" stroke-dasharray="113 176" transform="rotate(-90 258.5 58.0)"/>
          <rect className="thumb-block" x="16" y="109" width="90" height="55" rx="6"/><rect className="thumb-ink" x="25" y="118" width="31.5" height="4" rx="2"/><rect className="thumb-tone" x="25" y="128" width="45" height="8" rx="2"/>
          <rect className="thumb-block" x="115" y="109" width="189" height="55" rx="6"/><circle className="thumb-tone" cx="128" cy="122.2" r="3"/><rect className="thumb-ink" x="137" y="120.2" width="139.5" height="4" rx="2"/><circle className="thumb-tone" cx="128" cy="136.5" r="3"/><rect className="thumb-ink" x="137" y="134.5" width="100.8" height="4" rx="2"/><circle className="thumb-tone" cx="128" cy="150.8" r="3"/><rect className="thumb-ink" x="137" y="148.8" width="124" height="4" rx="2"/>
        </symbol>
      </svg>
  </div>
  );
}
