import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface AuthData {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

const useAuth = () => {
  const [auth, setAuth] = useState<AuthData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAuth = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/login');
        setAuth(response.data);
      } catch (err) {
        setError('Failed to authenticate');
      } finally {
        setLoading(false);
      }
    };

    fetchAuth();
  }, []);

  const logout = () => {
    setAuth(null);
    navigate('/login');
  };

  return { auth, loading, error, logout };
};

export default useAuth;