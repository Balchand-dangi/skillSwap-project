import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { fetchProjects } from '../services/api';
import TutorialCard from '../components/TutorialCard';

export default function Home() {
  const [projects, setProjects] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const loadProjects = async () => {
      try {
        const res = await fetchProjects(token);
        setProjects(res.data.items);
      } catch (err) {
        console.error(err.response?.data || err.message);
        alert('Failed to load projects');
      }
    };

    loadProjects();
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: '30px auto', padding: 20 }}>
      <h1>Browse Projects</h1>
      <p><a href="/upload">Upload Project (Admin Only)</a></p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {projects.length === 0 && <p>No projects yet.</p>}
        {projects.map(p => <TutorialCard key={p.projectId} t={p} />)}
      </div>
    </div>
  );
}
