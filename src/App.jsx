import './App.css'
import Layout from './Layout'
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home'
import Users from './pages/Users'
import AddUser from './pages/AddUser'
import Login from './pages/Login'
import ProtectedRoute from './ProtectedRoute';
function App() {
  return (
    <>
      <Routes>
        <Route path='login' element={<Login />} />
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='users' element={
            <ProtectedRoute>
              <Users />
            </ProtectedRoute>
          } />
          <Route path='add-user' element={<ProtectedRoute>
            <AddUser />
          </ProtectedRoute>} />
        </Route>
      </Routes>
    </>
  );
}
export default App