import { useEffect, useState } from 'react';
import { api } from './api.js';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];
const EMPTY = { company: '', role: '', status: 'Applied', appliedOn: '', notes: '' };

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(true);
  const [sortOrder, setSortOrder] = useState('newest');

  // Every server action goes through here: loading state, errors, then refresh
  async function run(action) {
    setBusy(true);
    setError('');
    try {
      await action?.();
      setItems(await api.list());
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => { run(); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const reset = () => { setForm(EMPTY); setEditId(null); };

  async function submit(e) {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return setError('Company and role are required');
    const data = { ...form, appliedOn: form.appliedOn || undefined };
    const ok = await run(() => (editId ? api.update(editId, data) : api.create(data)));
    if (ok) reset();
  }

  function edit(item) {
    setEditId(item._id);
    setForm({ ...EMPTY, ...item, appliedOn: item.appliedOn.slice(0, 10) });
  }

  function remove(item) {
    if (!window.confirm(`Delete ${item.company}?`)) return;
    if (item._id === editId) reset();
    run(() => api.remove(item._id));
  }

  const shown = items
    .filter(
      (i) =>
        (filter === 'All' || i.status === filter) &&
        `${i.company} ${i.role}`.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortOrder === 'newest'
        ? new Date(b.appliedOn) - new Date(a.appliedOn)
        : new Date(a.appliedOn) - new Date(b.appliedOn)
    );
  const count = (s) => (s === 'All' ? items.length : items.filter((i) => i.status === s).length);

  return (
    <main>
      <h1>Job Application Tracker</h1>

      <nav>
        {['All', ...STATUSES].map((s) => (
          <button key={s} className={filter === s ? 'active' : ''} onClick={() => setFilter(s)}>
            {s} ({count(s)})
          </button>
        ))}
      </nav>

      <form onSubmit={submit}>
        <input name="company" placeholder="Company" maxLength={80} value={form.company} onChange={change} />
        <input name="role" placeholder="Role" maxLength={80} value={form.role} onChange={change} />
        <select name="status" value={form.status} onChange={change}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input type="date" name="appliedOn" aria-label="Applied on" value={form.appliedOn} onChange={change} />
        <input name="notes" placeholder="Notes (optional)" maxLength={500} value={form.notes} onChange={change} />
        <button disabled={busy}>{editId ? 'Save changes' : 'Add application'}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      {error && <p role="alert">{error}</p>}
      <input className="search" placeholder="Search company or role" value={search} onChange={(e) => setSearch(e.target.value)} />

      {busy && <p>Loading…</p>}
      {!busy && shown.length === 0 && <p>No applications to show.</p>}
      <select aria-label="Sort applications by date" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
      <ul>
        {shown.map((i) => (
          <li key={i._id} className={i.status}>
            <div>
              <strong>{i.company}</strong>, {i.role}
              <small>{i.status}, applied {new Date(i.appliedOn).toLocaleDateString()}</small>
              {i.notes && <small>{i.notes}</small>}
            </div>
            <button onClick={() => edit(i)}>Edit</button>
            <button onClick={() => remove(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
