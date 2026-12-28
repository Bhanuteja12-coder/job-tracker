import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getJob, replaceJob } from '../api'
import JobForm from '../components/JobForm'
export default function EditJob() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    getJob(id).then(setJob).catch((err) => setError(err.message))
  }, [id])
  async function handleSave(form) {
    try {
      await replaceJob(id, form)
      navigate('/jobs')
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }
  return (
    <main className="container narrow">
      {error && <p className="error">{error}</p>}
      {job ? (
        <JobForm key={job.id} editingJob={job} onSave={handleSave}
          onCancel={() => navigate('/jobs')} />
      ) : !error && <p>Loading...</p>}
    </main>
  )
}