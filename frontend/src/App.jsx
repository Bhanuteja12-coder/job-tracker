import { useState, useEffect } from 'react'
import { createJob, deleteJob, getJobs, replaceJob, updateJob } from './api'
import JobForm from './components/JobForm'
import JobList from './components/JobList'
import Filters from './components/Filters'

export default function App() {
  const [jobs, setJobs] = useState([])
  const [editingJob, setEditingJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [version, setVersion] = useState(0)
  const reload = () => setVersion((v) => v+1)

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => {
      getJobs({search, status: statusFilter}, controller.signal)
      .then((data) => {
        setJobs(data)
        setError('')
        setLoading(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError')  return
        setError(err.message)
        setLoading(false)
      })
    }, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [search, statusFilter, version])

  async function handleSave(form) {
    try {
      setError('')
      if (editingJob) {
        await replaceJob(editingJob.id, form)
        // setJobs((list) => list.map((j) => (j.id === saved.id ? saved:j)))
        setEditingJob(null)
      } else {
        // const created = 
        await createJob(form)
        // setJobs((list) => [created, ...list])
      }
      reload()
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
      reload()
      // setJobs((list) => list.map((j) => (j.id === id ? saved : j)))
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
      reload()
      // setJobs((list) => list.filter((j) => j.id !== id))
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

      <Filters serach={search} status={statusFilter} 
      onSearch={setSearch} onStatus={setStatusFilter}
      onClear={() => {
        setSearch('')
        setStatusFilter('')
      }} />

      {loading ? <p>Loading...</p> : (
        <JobList jobs={jobs} onEdit={setEditingJob}
        filtered={Boolean(search || statusFilter)}
          onStatusChange={handleStatusChange} onDelete={handleDelete} />
      )}
    </main>
  )
}
