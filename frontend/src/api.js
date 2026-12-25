const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

async function request(path, method='GET', body) {
    const response = await fetch(`${API_URL}${path}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
    })

    if (!response.ok) {
        throw new Error(`${method} failed with status ${response.status}`)
    }
    return response.status === 204 ? null : response.json()
}

export const getJobs = () => request('/jobs/')
export const createJob = (job) => request('/jobs/', 'POST', job)
export const replaceJob = (id, job) => request(`/jobs/${id}/`, 'PUT', job)
export const updateJob = (id, changes) => request(`/jobs/${id}/`, 'PATCH', changes)
export const deleteJob = (id) => request(`/jobs/${id}`, 'DELETE')