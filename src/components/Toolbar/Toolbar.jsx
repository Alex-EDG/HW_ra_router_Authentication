import { useContext, useState } from 'react';
import './Toolbar.css';
import ToolbarForm from './ToolbarForm/ToolbarForm';
import ToolbarAuth from './ToolbarAuth/ToolbarAuth';
import AuthContext from '../../contexts/AuthContext';

export default function Toolbar() {
  const { profile } = useContext(AuthContext);
  const [ toolbarForm, setToolbarForm ] = useState({
    username: '',
    password: '',
  });

  return (
    <div className="toolbar">
      <h3 className="toolbar-name">Neto Social</h3>
      {profile ? (
        <ToolbarAuth name={ profile.name } avatar={ profile.avatar } />
      ) : (
        <ToolbarForm
          toolbarForm={toolbarForm}
          setToolbarForm={setToolbarForm}
        />
      )}
    </div>
  );
};
