import { useContext } from 'react';
import './Posts.css';
import PostsPlaceholder from './PostsPlaceholder/PostsPlaceholder';
import AuthContext from '../../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Posts() {
  const { posts } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="posts">
      {posts === null ? (
        <PostsPlaceholder />
      ) : (
        <div className="posts-container">
          {posts.map(({ id, title, image, content }) => {
            const clickPost = () => {
              navigate(`/news/${id}`);
            };

            return (
              <div className="post" key={id} onClick={clickPost}>
                <img src={image} alt="img" className="post-img" />
                <div className="description">
                  <h4 className="description-title">{title}</h4>
                  <p className="description-text">{content}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
