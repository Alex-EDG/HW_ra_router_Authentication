import './App.css';
import Posts from './components/Posts/Posts';
import Toolbar from './components/Toolbar/Toolbar';
import AuthProvider from './components/AuthProvider/AuthProvider';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PostView from './components/PostView/PostView';
import Page404 from './components/Page404/Page404';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Toolbar />
        <Routes>
          <Route path='/' Component={Posts} />
          <Route path='/news' Component={Posts} />
          <Route path='/news/:id' Component={PostView} />
          <Route path='*' Component={Page404} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
