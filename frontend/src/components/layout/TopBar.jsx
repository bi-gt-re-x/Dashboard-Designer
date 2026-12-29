import {useState, useEffect} from 'react';

export default function TopBar({}) {
  return (
    <header className="topbar">
        <h1 className="topbar__title">All Dashboards</h1>
        <div className="topbar__actions">
          <button className="button" type="button" command="show-modal" commandfor="import-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-upload"></use></svg> Import</button>
          <button className="button button--primary" type="button" command="show-modal" commandfor="new-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-plus"></use></svg> New Dashboard</button>
        </div>
    </header>
  )
}
