import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../services/api';
import TaskForm from '../components/TaskForm';

export default function CreateEditTask(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState({ title:'', description:'', status:'pending' });

  useEffect(()=>{
    if(id){
      (async ()=>{
        try { const res = await API.get(`/tasks/${id}`); setInitial({ title: res.data.title, description: res.data.description, status: res.data.status }); } catch(err){ alert(err.response?.data?.message||'Error'); }
      })();
    }
  },[id]);

  const submit = async (data) => {
    try {
      if(id){ await API.put(`/tasks/${id}`, data); }
      else { await API.post('/tasks', data); }
      navigate('/');
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  return (
    <div className="page">
      <h2>{id ? 'Edit' : 'Create'} Task</h2>
      <TaskForm initial={initial} onSubmit={submit} />
    </div>
  );
}
