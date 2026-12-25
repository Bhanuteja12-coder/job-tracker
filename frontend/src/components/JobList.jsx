import {STATUSES} from '../constants'

export default function JobList({ jobs, onEdit, onStatusChange, onDelete }) {
    if (jobs.length === 0) {
        return <p className='empty' >No jobs yet. add your first one.</p>
    }

    return (
        <ul className='list'>
            {jobs.map((job) => (
                <li key={job.id} className={`card job $(job.status)`} >
                    <h3  > {job.role} </h3>
                    <p> {job.company} {job.location && `, ${job.location}`} </p>
                    {job.notes && <p> {job.notes} </p>}

                    <div className='actions' >
                        <select aria-label='Status' value={job.status} onChange={(e) => onStatusChange(job.id, e.target.value)} >
                            {STATUSES.map((s) => <option key={s} value={s}>{s}</option> )}
                        </select>

                        <button onClick={() => onEdit(job)} >edit</button>
                        <button className='danger' onClick={() => onDelete(job.id)} >delete</button>
                    </div>
                </li>
            ))}
        </ul>
    )
}