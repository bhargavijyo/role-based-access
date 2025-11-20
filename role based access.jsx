import { useEffect, useState, useContext } from 'react';
import API from '../services/api';
import TaskCard from '../components/TaskCard';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard(){
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const { user } = useContext(AuthContext);

  const fetchTasks = async (p = 1) => {
    try {
      const res = await API.get('/tasks', { params: { page: p, limit: 10, search, status } });
      setTasks(res.data.tasks);
      setPage(res.data.page);
      setTotalPages(res.data.pages);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to fetch tasks');
    }
  };

  useEffect(() => { fetchTasks(1); }, []);

  const remove = async (id) => {
    if (!confirm('Delete this task?')) return;
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  return (
    <div className="page">
      <h2>Dashboard</h2>
      <div style={{marginBottom:12}}>
        <Link to="/create">Create Task</Link>
      </div>

      <div style={{marginBottom:12}}>
        <input placeholder="Search title" value={search} onChange={(e)=>setSearch(e.target.value)} />
        <select value={status} onChange={(e)=>setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button onClick={()=>fetchTasks(1)}>Filter</button>
      </div>

      <div>
        {tasks.map(t => (
          <TaskCard key={t._id} task={t} onDelete={remove} />
        ))}
      </div>

      <div style={{marginTop:12}}>
        <button onClick={()=>{ if(page>1) fetchTasks(page-1); }}>Prev</button>
        <span style={{margin: '0 8px'}}>Page {page} / {totalPages}</span>
        <button onClick={()=>{ if(page<totalPages) fetchTasks(page+1); }}>Next</button>
      </div>
    </div>
  );
}
