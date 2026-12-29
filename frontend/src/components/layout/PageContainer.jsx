import {useState, useEffect} from 'react';

export default function PageContainer({ heading, description, children }) {
  return (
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
              <button className="icon-button" type="button" aria-label="My Dashboard actions" title="My Dashboard actions" popoverTarget="dashboard-menu"><svg className="icon" aria-hidden="true"><use href="#icon-more"></use></svg></button>
            </div>
            <p className="card__meta">9 widgets · Edited just now <span className="badge badge--accent">Opens at start</span></p>
          </div>
        </article>

        <article className="card">
          <svg className="thumb" style={{"--tone": "var(--blue)"}} viewBox="0 0 320 180" aria-hidden="true"><use href="#thumb-student"></use></svg>
          <div className="card__body">
            <div className="card__title">
              <h3><a href="index.html">Spring Semester</a></h3>
              <button className="icon-button" type="button" aria-label="Spring Semester actions" title="Spring Semester actions" popoverTarget="dashboard-menu"><svg className="icon" aria-hidden="true"><use href="#icon-more"></use></svg></button>
            </div>
            <p className="card__meta">7 widgets · Edited yesterday</p>
          </div>
        </article>

        <article className="card">
          <svg className="thumb" style={{"--tone": "var(--green)"}} viewBox="0 0 320 180" aria-hidden="true"><use href="#thumb-habits"></use></svg>
          <div className="card__body">
            <div className="card__title">
              <h3><a href="index.html">Daily Habits</a></h3>
              <button className="icon-button" type="button" aria-label="Daily Habits actions" title="Daily Habits actions" popoverTarget="dashboard-menu"><svg className="icon" aria-hidden="true"><use href="#icon-more"></use></svg></button>
            </div>
            <p className="card__meta">4 widgets · Edited Apr 26</p>
          </div>
        </article>

        <article className="card">
          <svg className="thumb" style={{"--tone": "var(--pink)"}} viewBox="0 0 320 180" aria-hidden="true"><use href="#thumb-developer"></use></svg>
          <div className="card__body">
            <div className="card__title">
              <h3><a href="index.html">Side Project</a></h3>
              <button className="icon-button" type="button" aria-label="Side Project actions" title="Side Project actions" popoverTarget="dashboard-menu"><svg className="icon" aria-hidden="true"><use href="#icon-more"></use></svg></button>
            </div>
            <p className="card__meta">6 widgets · Edited Apr 24</p>
          </div>
        </article>

        <article className="card">
          <svg className="thumb" style={{"--tone": "var(--orange)"}} viewBox="0 0 320 180" aria-hidden="true"><use href="#thumb-finance"></use></svg>
          <div className="card__body">
            <div className="card__title">
              <h3><a href="index.html">Monthly Budget</a></h3>
              <button className="icon-button" type="button" aria-label="Monthly Budget actions" title="Monthly Budget actions" popoverTarget="dashboard-menu"><svg className="icon" aria-hidden="true"><use href="#icon-more"></use></svg></button>
            </div>
            <p className="card__meta">5 widgets · Edited Apr 21</p>
          </div>
        </article>

        <button className="card card--new" type="button" command="show-modal" commandfor="new-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-plus"></use></svg> New Dashboard</button>
      </div>
    </div>
  )
}
