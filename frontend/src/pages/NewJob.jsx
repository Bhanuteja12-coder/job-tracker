import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createJob } from '../api'
import JobForm from '../components/JobForm'

export default function NewJob() {
    const navigate = useNavigate()
    const [error, setError] = useState('')

    async function handleSave(form) {
        try {
            await createJob(form)
            navigate('/jobs')
            return true
        } catch (err) {
            setError(err.message)
            return false
        }
    }

    return (
        <main className='container narrow'>
            {error && <p className='error'>
                {error}
                </p>}
            <JobForm onSave={handleSave} />
        </main>
    )
}