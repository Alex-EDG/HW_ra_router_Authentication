import { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AuthContext from '../../contexts/AuthContext';
import './Post.css';

export default function PostView() {
  const { token } = useContext(AuthContext);
  const [ post, setPost ] = useState({});
  const navigate = useNavigate();
  const params = useParams();
  const url = import.meta.env.VITE_APP_API_URL;

  useEffect(() => {
    try {
      (async() => {
        const responsePost = await fetch(`${url}/private/news/${params.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        });
        if (!responsePost.ok) {
          throw new Error('Ошибка HTTP: ' + response.status);
        };
        const dataPost = await responsePost.json();
        setPost(dataPost);
      })();
    } catch (error) {
      console.error('Произошла ошибка:', error);
    };
  }, [ params, token, navigate ]);

  return (
    <div className="post-container">
      <div className="post">
        <img src={post?.image} alt="img" className="post-img" />
        <div className="description">
          <h4 className="description-title">{post?.title}</h4>
          <p className="description-text">{post?.content}</p>
        </div>
      </div>
    </div>
  );
};
