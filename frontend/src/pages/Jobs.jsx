import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { deleteJob, getJobs, updateJob } from '../api'
import Filters from '../components/Filters'
import JobList from '../components/JobList'
import Pagination from '../components/Pagination'
const PAGE_SIZE = 5 // must match page_size in views.py
export default function Jobs() {
  const navigate = useNavigate()
  // Lets the dashboard open /jobs?status=offer
  const [params] = useSearchParams()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState(params.get('status') || '')
  const [ordering, setOrdering] = useState('newest')
  const [page, setPage] = useState(1)
  const [count, setCount] = useState(0)
  const [confirmId, setConfirmId] = useState(null)
  const [version, setVersion] = useState(0)
  const reload = () => setVersion((v) => v + 1)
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
          if (err.name === 'AbortError') return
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
  function changeQuery(setter, value) {
    setter(value)
    setPage(1)
    setConfirmId(null)
  }
  async function handleStatusChange(id, status) {
    try {
      setError('')
      const saved = await updateJob(id, { status })
      setJobs((list) => list.map((j) => (j.id === id ? saved : j)))
      reload()
    } catch (err) {
      setError(err.message)
    }
  }
  async function handleDelete(id) {
    try {
      setError('')
      await deleteJob(id)
      setJobs((list) => list.filter((j) => j.id !== id))
      setConfirmId(null)
      reload()
    } catch (err) {
      setError(err.message)
    }
  }
  return (
    <main className="container">
      <h1>Your jobs</h1>
      {error && <p className="error">{error}</p>}
      <Filters
        search={search}
        status={statusFilter}
        ordering={ordering}
        onSearch={(value) => changeQuery(setSearch, value)}
        onStatus={(value) => changeQuery(setStatusFilter, value)}
        onOrdering={(value) => changeQuery(setOrdering, value)}
        onClear={() => {
          changeQuery(setSearch, '')
          setStatusFilter('')
        }}
      />
      {loading ? <p>Loading...</p> : (
        <>
          <JobList jobs={jobs} confirmId={confirmId}
            filtered={Boolean(search || statusFilter)}
            onEdit={(job) => navigate(`/jobs/${job.id}/edit`)}
            onStatusChange={handleStatusChange}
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