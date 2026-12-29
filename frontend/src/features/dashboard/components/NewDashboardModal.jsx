import { useId } from 'react'

import Button from '../../../components/ui/Button.jsx'
import Input from '../../../components/ui/Input.jsx'
import Modal from '../../../components/ui/Modal.jsx'
import { notImplemented } from '../../../lib/utils.js'

export default function NewDashboardModal({ open, onClose }) {
  const formId = useId()

  function handleSubmit(event) {
    event.preventDefault()
    const { name, description } = Object.fromEntries(new FormData(event.currentTarget))
    // TODO: create it with a mutation (see useDashboards.js), then close and open the editor.
    notImplemented(`Creating a dashboard (${name}, ${description || 'no description'})`)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="New dashboard"
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit" form={formId}>
            Create Dashboard
          </Button>
        </>
      }
    >
      <form id={formId} className="form" onSubmit={handleSubmit}>
        <Input label="Name" name="name" placeholder="e.g. Spring semester" maxLength={120} required />
        <Input label="Description" name="description" placeholder="Optional" />
      </form>
    </Modal>
  )
}
