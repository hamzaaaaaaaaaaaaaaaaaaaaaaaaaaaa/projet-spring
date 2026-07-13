import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import DepositList from './pages/DepositList';
import DepositForm from './pages/DepositForm';
import MaterialManagement from './pages/MaterialManagement';
import Notifications from './pages/Notifications';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import PrivateRoute from './utils/PrivateRoute';
import { AuthProvider } from './context/AuthContext';

function AppContent() {
  const location = useLocation();
  const noSidebarRoutes = ['/landing', '/login', '/register', '/forgot-password'];
  const showSidebar = !noSidebarRoutes.includes(location.pathname);

  return (
    <div className="app-container">
      {showSidebar && <Sidebar />}
      <main className="main-content" style={{ padding: showSidebar ? '2rem' : '0' }}>
        <Routes>
          <Route path="/landing" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/deposits" element={<PrivateRoute><DepositList /></PrivateRoute>} />
          <Route path="/deposits/new" element={<PrivateRoute><DepositForm /></PrivateRoute>} />
          <Route path="/materials" element={<PrivateRoute><MaterialManagement /></PrivateRoute>} />
          <Route path="/notifications" element={<PrivateRoute><Notifications /></PrivateRoute>} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
