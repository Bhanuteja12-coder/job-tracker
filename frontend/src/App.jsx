import { useState, useEffect } from 'react'
import { createJob, deleteJob, getJobs, replaceJob, updateJob } from './api'
import JobForm from './components/JobForm'
import JobList from './components/JobList'

export default function App() {
  const [jobs, setJobs] = useState([])
  const [editingJob, setEditingJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getJobs()
    .then(setJobs)
    .catch((err) => setError(err.message))
    .finally(() => setLoading(false))
  }, [])

  async function handleSave(form) {
    try {
      setError('')
      if (editingJob) {
        const saved = await replaceJob(editingJob.id, form)
        setJobs((list) => list.map((j) => (j.id === saved.id ? saved:j)))
        setEditingJob(null)
      } else {
        const created = await createJob(form)
        setJobs((list) => [created, ...list])
      }
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  async function handleStatusChange(id, status) {
    try {
      setError('')
      const saved = await updateJob(id, { status })
      setJobs((list) => list.map((j) => (j.id === id ? saved : j)))
      if (editingJob?.id === id) setEditingJob(saved)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this job?')) return
    try {
      setError('')
      await deleteJob(id)
      setJobs((list) => list.filter((j) => j.id !== id))
      if (editingJob?.id === id) setEditingJob(null)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="container">
      <h1>Job Application Tracker</h1>
      {error && <p className="error">{error}</p>}
      <JobForm
        key={editingJob ? `${editingJob.id}-${editingJob.updated_at}` : 'new'}
        editingJob={editingJob}
        onSave={handleSave}
        onCancel={() => setEditingJob(null)}
      />
      {loading ? <p>Loading...</p> : (
        <JobList jobs={jobs} onEdit={setEditingJob}
          onStatusChange={handleStatusChange} onDelete={handleDelete} />
      )}
    </main>
  )
}
