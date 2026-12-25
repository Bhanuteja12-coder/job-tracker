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
        <form className='card form' onSubmit={handleSubmit}>
            <h2> { editingJob ? 'Edit Job' : 'Add a job' } </h2>
            <input name='company' placeholder='company' value={form.company} onChange={handleChange} maxLength='100' required />
            <input name='role' placeholder='role' value={form.role} onChange={handleChange} maxLength='100' required />
            <input name='location' placeholder='location' value={form.location} onChange={handleChange} maxLength='100' />
            <select>
                {STATUSES.map((s) => <option key={s} value={s} > {s} </option>)}
            </select>
            <textarea name='notes' placeholder='notes' value={form.notes} onChange={handleChange} />
            <div className='actions'>
                <button type='submit'  >
                    { editingJob ? 'save changes' : 'add job' }
                </button>
                { editingJob && (
                    <button type='button' className='secondary' onClick={onCancel}>Cancel</button>
                )}
            </div>
        </form>
    )
}