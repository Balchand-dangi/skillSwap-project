import { useState } from 'react';
import { useRouter } from 'next/router';
import { addProject, getPresignedUrl } from '../services/api';

export default function Upload() {
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !title || !tag) return alert('Fill all fields');
    setUploading(true);

    try {
      const token = localStorage.getItem('token');

      // 1. Get presigned URL
      const pres = await getPresignedUrl({ filename: file.name, contentType: file.type }, token);
      const { url, key } = pres.data;

      // 2. Upload to S3
      await fetch(url, { method: 'PUT', body: file, headers: { 'Content-Type': file.type } });

      // 3. Save project info
      await addProject({ title, skillTag: tag, fileKey: key, fileName: file.name }, token);

      alert('Uploaded successfully');
      router.push('/');
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: '30px auto', padding: 20 }}>
      <h1>Upload Project (Admin)</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Title"
          required
          style={{ width: '100%', marginBottom: 10 }}
        />
        <input
          value={tag}
          onChange={e => setTag(e.target.value)}
          placeholder="Skill Tag"
          required
          style={{ width: '100%', marginBottom: 10 }}
        />
        <input
          type="file"
          onChange={e => setFile(e.target.files[0])}
          required
          style={{ marginBottom: 10 }}
        />
        <button type="submit">{uploading ? 'Uploading...' : 'Upload'}</button>
      </form>
    </div>
  );
}
