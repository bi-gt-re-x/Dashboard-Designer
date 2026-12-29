import { useId } from 'react'
import Button from '../../../components/ui/Button.jsx'
import Input from '../../../components/ui/Input.jsx'
import Modal from '../../../components/ui/Modal.jsx'
import { notImplemented } from '../../../lib/utils.js'

export default function NewDashboardModal({ options }) {
  return (
    <dialog className="dialog" id="new-dashboard" aria-labelledby="new-dashboard-title" closedby="any">
        <header className="dialog__header">
          <h2 id="new-dashboard-title">New dashboard</h2>
          <button className="icon-button" type="button" aria-label="Close" title="Close" command="close" commandfor="new-dashboard"><svg className="icon" aria-hidden="true"><use href="#icon-close"></use></svg></button>
        </header>
        <form method="dialog">
          <div className="dialog__body">
            <div className="field">
              <label className="field__label" htmlFor="new-name">Name</label>
              <input className="input" id="new-name" type="text" placeholder="e.g. Spring semester" required />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="new-description">Description</label>
              <input className="input" id="new-description" type="text" placeholder="Optional" />
            </div>
            <fieldset className="field">
              <legend className="field__label">Start with</legend>
              <div className="options">

                {options.map((option, index) => {
                  if (index === 0) {
                    return (
                      <label key={index} className="option"><input type="radio" name="new-start" defaultValue={option} 
                      /><span><strong>Blank dashboard</strong> <span className="hint">An empty grid.</span></span></label>
                    )
                  }
                  else if (index === 1) {
                    return (
                      <label key={index} className="option"><input type="radio" name="new-start" defaultValue={option} 
                      /><span><strong>A template</strong> <span className="hint">Choose from 10 ready-made layouts.</span></span></label>
                    )
                  }
                  else {
                    return (
                      <label key={index} className="option"><input type="radio" name="new-start" defaultValue={option} 
                      /><span><strong>A copy of My Dashboard</strong> <span className="hint">Same widgets, layout and appearance.</span></span></label>
                    )
                  }
                })}
    
              </div>
            </fieldset>
          </div>
          <footer className="dialog__footer">
            <button className="button" type="button" command="close" commandfor="new-dashboard">Cancel</button>
            <button className="button button--primary" type="submit">Create Dashboard</button>
          </footer>
        </form>
      </dialog>
  )
}
