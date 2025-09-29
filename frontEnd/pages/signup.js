import { useState } from 'react';
import { useRouter } from 'next/router';
import { signupUser } from '../services/api';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await signupUser({ email, password });
      alert('Signup successful');
      router.push('/login');
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Signup failed');
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '50px auto', padding: 20 }}>
      <h1>Signup</h1>
      <form onSubmit={handleSignup}>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder='Email'
          required
          style={{ width: '100%', marginBottom: 10 }}
        />
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder='Password'
          required
          style={{ width: '100%', marginBottom: 10 }}
        />
        <button type='submit'>Signup</button>
      </form>
    </div>
  );
}
