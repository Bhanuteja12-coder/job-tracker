import { clearToken, getToken } from "./auth";
const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";
async function request(path, method = "GET", body, signal) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Token ${token}`;
  const response = await fetch(`${API_URL}${path}`, {
    method,
    signal,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    // The token is no longer valid: log the user out in the app
    if (response.status === 401) {
      clearToken();
      window.dispatchEvent(new Event("auth-expired"));
    }
    const error = new Error(`${method} failed with status ${response.status}`);
    error.status = response.status;
    // Field messages from Django, such as { username: ['Taken.'] }
    error.data = await response.json().catch(() => null);
    throw error;
  }
  // DELETE returns 204 with no body
  return response.status === 204 ? null : response.json();
}
export function getJobs({ search, status, ordering, page }, signal) {
  const params = new URLSearchParams({ ordering, page });
  if (search) params.set("search", search);
  if (status) params.set("status", status);
  return request(`/jobs/?${params}`, "GET", undefined, signal);
}
export const createJob = (job) => request("/jobs/", "POST", job);
export const replaceJob = (id, job) => request(`/jobs/${id}/`, "PUT", job);
export const updateJob = (id, changes) =>
  request(`/jobs/${id}/`, "PATCH", changes);
export const deleteJob = (id) => request(`/jobs/${id}/`, "DELETE");
export const getJob = (id) => request(`/jobs/${id}/`);
export const getStats = () => request("/jobs/stats/");
export const register = (user) => request("/register/", "POST", user);
export const login = (details) => request("/login/", "POST", details);
export const logout = () => request("/logout/", "POST");
export const getMe = () => request("/me/");
