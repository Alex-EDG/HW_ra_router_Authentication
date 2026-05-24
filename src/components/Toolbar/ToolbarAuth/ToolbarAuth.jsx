import { useContext } from 'react';
import AuthContext from '../../../contexts/AuthContext';

export default function ToolbarAuth({ name, avatar }) {
  const { handleLogout } = useContext(AuthContext);

  return (
    <div className="auth">
      <div className="welcome">{`Hello, ${name}`}</div>
      <img src={avatar} alt="avatar" className="img"></img>
      <button type="button" className="logout-btn" onClick={handleLogout}>Logout</button>
    </div>
  );
};
