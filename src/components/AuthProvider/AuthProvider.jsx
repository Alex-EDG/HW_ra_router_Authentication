import { useEffect, useState } from 'react';
import AuthContext from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AuthProvider(props) {
  const [ token, setToken ] = useState(localStorage.getItem('token'));
  const [ profile, setProfile ] = useState(null);
  const [ posts, setPosts ] = useState(null);
  const navigate = useNavigate();
  const url = import.meta.env.VITE_APP_API_URL;

  const handleLogin = async(login, password) => {

    try {
      const responseAuth = await fetch(`${url}/auth`, {
        method: 'POST',
        credentials: 'omit',
        body: JSON.stringify({
          login,
          password,
        }),
      });

      if (!responseAuth.ok) {
        throw new Error('Ошибка HTTP: ' + response.status);
      };

      const dataAuth = await responseAuth.json();
      setToken(dataAuth.token);
      localStorage.setItem('token', dataAuth.token);
      navigate('/news');
    } catch (error) {
      console.error('Произошла ошибка:', error);
    };
  };

  const handleLogout = () => {
    setProfile(null);
    setPosts(null);
    localStorage.clear();
    navigate('/');
  };

  useEffect(() => {
    if (token === null) return;
    try {
      (async() => {
        const responseProfile = await fetch(`${url}/private/me`, {
          credentials: 'omit',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!responseProfile.ok) {
          throw new Error('Ошибка HTTP: ' + responseProfile.status);
        };

        const dataProfile = await responseProfile.json();
        setProfile(dataProfile);
      })();
    } catch (error) {
      console.error('Произошла ошибка:', error);
    };

    try {
      (async() => {
        const responsePosts = await fetch(`${url}/private/news`, {
          credentials: 'omit',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!responsePosts.ok) {
          throw new Error('Ошибка HTTP: ' + response.status);
        };
        const dataPosts = await responsePosts.json();
        setPosts(dataPosts);
      })();
    } catch (error) {
      console.error('Произошла ошибка:', error);
    };
  }, [ token ]);

  return (
    <AuthContext.Provider
      value={{ handleLogin, handleLogout, token, profile, posts }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};
