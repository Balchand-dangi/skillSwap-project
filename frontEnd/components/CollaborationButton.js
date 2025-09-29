import axios from 'axios';

export default function CollaborationButton({ tutorialId }) {
  const handleRequest = async () => {
    const token = localStorage.getItem('token');
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_BASE}/collabRequest`, { tutorialId }, {
        headers: { Authorization: token }
      });
      alert('Collaboration request sent');
    } catch (err) {
      console.error(err);
      alert('Failed to send request');
    }
  };

  return <button onClick={handleRequest}>Request Collaboration</button>;
}
