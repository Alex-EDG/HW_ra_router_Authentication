import { useContext } from 'react';
import AuthContext from '../../../contexts/AuthContext';

export default function ToolbarForm({ toolbarForm, setToolbarForm }) {
  const { handleLogin } = useContext(AuthContext);

  const handleInput = ({ target }) => {
    const { name, value } = target;

    setToolbarForm(prevForm => ({ ...prevForm, [name]: value }));
  };

  const handleClick = () => {
    handleLogin(toolbarForm.username, toolbarForm.password);
    setToolbarForm({ username: '', password: '' });
  };

  return (
    <form action="" className="login-form">
      <input
        className="login-form-input"
        type="text"
        name="username"
        placeholder="Username"
        onChange={handleInput}
        value={toolbarForm.username}
      />
      <input
        className="login-form-input"
        type="text"
        name="password"
        placeholder="Password"
        onChange={handleInput}
        value={toolbarForm.password}
      />
      <button className="login-form-login" type="button" onClick={handleClick}>Login</button>
    </form>
  );
};
