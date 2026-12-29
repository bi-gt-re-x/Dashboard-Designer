import { LayoutGrid, Plus, ServerOff } from 'lucide-react'
import { useState, useEffect } from 'react'

import AppShell from '../../components/layout/AppShell';
import DashboardCard from './components/DashboardCard';
import NewDashboardModal from './components/NewDashboardModal';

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
  
  const [options, setOption] = useState([false, false, false]);
  const [impCheck, setImpCheck] = useState([]);


  return (
    <div className="dashboard">
      
      <AppShell />

      <div className="menu" id="dashboard-menu" popover="auto">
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

      <NewDashboardModal options={options} />

      <dialog className="dialog" id="rename-dashboard" aria-labelledby="rename-dashboard-title" closedby="any">
        <header className="dialog__header">
          <h2 id="rename-dashboard-title">Rename dashboard</h2>
          <button className="icon-button" type="button" aria-label="Close" title="Close" command="close" commandfor="rename-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-close"></use></svg></button>
        </header>
        <form method="dialog">
          <div className="dialog__body">
            <div className="field">
              <label className="field__label" htmlFor="rename-name">Name</label>
              <input className="input" id="rename-name" type="text" defaultValue={"My Dashboard"} required />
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
              <label className="field__label" htmlFor="template-name">Template name</label>
              <input className="input" id="template-name" type="text" defaultValue={"My Dashboard template"} required />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="template-description">Description</label>
              <input className="input" id="template-description" type="text" placeholder="Optional" />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="template-category">Category</label>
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
              <label className="field__label" htmlFor="import-json">Or paste the configuration</label>
              <textarea className="input input--code" id="import-json" rows="4" placeholder='{ "version": 1, "name": "…", "widgets": [] }'></textarea>
            </div>
            <div className="options">
              <label className="option"><input type="radio" name="import-as" defaultChecked /><span><strong>Add as a new dashboard</strong> <span className="hint">Your current dashboards stay as they are.</span></span></label>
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
              <label className="checkbox"><input type="checkbox" defaultChecked /> Widgets and layout</label>
              <label className="checkbox"><input type="checkbox" defaultChecked /> Appearance</label>
              <label className="checkbox"><input type="checkbox" /> Widget data</label>
            </div>
            <pre className="code" tabIndex={0} aria-label="Configuration preview">
              {JSON.stringify(version, null, 2)}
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
      
      <DashboardCard />
      
  </div>
  );
}
