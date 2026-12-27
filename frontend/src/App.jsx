import { useState, useEffect } from 'react'
import { createJob, deleteJob, getJobs, replaceJob, updateJob } from './api'
import JobForm from './components/JobForm'
import JobList from './components/JobList'
import Filters from './components/Filters'
import Pagination from './components/Pagination'

const PAGE_SIZE = 5 

export default function App() {
  const [jobs, setJobs] = useState([])
  const [editingJob, setEditingJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [ordering, setOrdering] = useState('newest')
  const [page, setPage] = useState(1)
  const [count, setCount] = useState(0)
  const [confirmId, setConfirmId] = useState(null)

  const [version, setVersion] = useState(0)
  const reload = () => setVersion((v) => v+1)

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => {
      const query = { search, status: statusFilter, ordering, page }
      getJobs(query, controller.signal)
      .then((data) => {
        setJobs(data.results)
        setCount(data.count)
        setError('')
        setLoading(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError')  return
        if (err.status === 404 && page > 1) {
          setPage(page - 1)
          return
        }
        setError(err.message)
        setLoading(false)
      })
    }, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [search, statusFilter, ordering, page, version])

  function showSaved(saved) {
    setJobs((list) => list.map((j) => (j.id === saved.id ? saved : j)))
  }

  function changeQuery(setter, value) {
    setter(value)
    setPage(1)
    setConfirmId(null)
  }

  async function handleSave(form) {
    try {
      setError('')
      if (editingJob) {
        // await replaceJob(editingJob.id, form)
        // setJobs((list) => list.map((j) => (j.id === saved.id ? saved:j)))
        showSaved(await replaceJob(editingJob.id, form))
        setEditingJob(null)
      } else {
        // const created = 
        await createJob(form)
        setPage(1)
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
      showSaved(saved)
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
      setJobs((list) => list.filter((j) => j.id !== id))
      setConfirmId(null)
      reload()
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

      <Filters search={search} status={statusFilter} 
      ordering={ordering}
      onSearch={(value) => changeQuery(setSearch, value)}
        onStatus={(value) => changeQuery(setStatusFilter, value)}
        onOrdering={(value) => changeQuery(setOrdering, value)}
        onClear={() => {
          changeQuery(setSearch, '')
          setStatusFilter('')
        }} />

      {loading ? <p>Loading...</p> : (
         <>
          <JobList jobs={jobs} confirmId={confirmId}
            filtered={Boolean(search || statusFilter)}
            onEdit={setEditingJob} onStatusChange={handleStatusChange}
            onAskDelete={setConfirmId} onDelete={handleDelete} />
          <Pagination page={page} totalPages={Math.ceil(count / PAGE_SIZE)}
            onPage={(value) => {
              setPage(value)
              setConfirmId(null)
            }} />
        </>
      )}
    </main>
  )
}
