import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../api";
const EMPTY = { username: "", email: "", password: "", confirm_password: "" };
const FIELDS = [
  ["username", "Username", "text", "username"],
  ["email", "Email", "email", "email"],
  ["password", "Password", "password", "new-password"],
  ["confirm_password", "Confirm password", "password", "new-password"],
];
export default function Register() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [createdName, setCreatedName] = useState("");
  const [show, setShow] = useState(false);
  const [saving, setSaving] = useState(false);
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    setMessage("");
    setSaving(true);
    try {
      const user = await register(form);
      setCreatedName(user.username);
      setForm(EMPTY);
    } catch (err) {
      if (err.status === 400 && err.data) setErrors(err.data);
      else setMessage("Could not sign up. Check that the server is running.");
    } finally {
      setSaving(false);
    }
  }
  if (createdName) {
    return (
      <main className="container narrow">
        <div className="card">
          <h2>Account created</h2>
          <p>Welcome, {createdName}. You can log in now.</p>
          <Link className="button" to="/login">
            Log in
          </Link>
        </div>
      </main>
    );
  }
  return (
    <main className="container narrow">
      <form className="card form" onSubmit={handleSubmit}>
        <h2>Create your account</h2>
        {message && <p className="error">{message}</p>}
        {FIELDS.map(([name, label, type, autoComplete]) => (
          <label key={name}>
            {label}
            <input
              name={name}
              value={form[name]}
              onChange={handleChange}
              type={type === "password" && show ? "text" : type}
              autoComplete={autoComplete}
              required
            />
            {errors[name] && (
              <small className="field-error">
                {[errors[name]].flat().join(" ")}
              </small>
            )}
          </label>
        ))}
        <label className="check">
          <input
            type="checkbox"
            checked={show}
            onChange={(e) => setShow(e.target.checked)}
          />
          Show password
        </label>
        <button type="submit" disabled={saving}>
          {saving ? "Creating account..." : "Create account"}
        </button>
      </form>
    </main>
  );
}
