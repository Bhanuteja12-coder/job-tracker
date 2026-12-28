import { useState } from 'react'
import { STATUSES } from '../constants'
const EMPTY = { company: '', role: '', location: '', status: 'applied', notes: '' }
export default function JobForm({ editingJob, onSave, onCancel }) {
  const [form, setForm] = useState(editingJob || EMPTY)
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }
  async function handleSubmit(e) {
    e.preventDefault()
    const saved = await onSave(form)
    if (saved) setForm(EMPTY)
  }
  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editingJob ? 'Edit job' : 'Add a job'}</h2>
      <label>
        Company
        <input name="company" value={form.company} onChange={handleChange}
          maxLength="100" required />
      </label>
      <label>
        Role
        <input name="role" value={form.role} onChange={handleChange}
          maxLength="100" required />
      </label>
      <label>
        Location
        <input name="location" value={form.location} onChange={handleChange}
          maxLength="100" />
      </label>
      <label>
        Status
        <select name="status" value={form.status} onChange={handleChange}>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>
      <label>
        Notes
        <textarea name="notes" rows="4" value={form.notes} onChange={handleChange} />
      </label>
      <div className="actions">
        <button type="submit">{editingJob ? 'Save changes' : 'Add job'}</button>
        {editingJob && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}