import React, { useContext } from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import MyTasksPage from './pages/MyTasksPage';

const AppContent = () => {
  const { user } = useContext(AuthContext);
  const isAuthenticated = !!user;

  return (
    <Router>
      <Switch>
        {/* Public Routes - No Navbar/Sidebar */}
        <Route exact path="/login" component={LoginPage} />
        <Route exact path="/signup" component={SignupPage} />

        {/* Protected Routes - With Navbar/Sidebar */}
        {isAuthenticated ? (
          <>
            <Navbar />
            <div className="flex">
              <Sidebar />
              <main className="flex-grow ml-64 pt-16">
                <Route exact path="/" component={DashboardPage} />
                <Route exact path="/dashboard" component={DashboardPage} />
                <Route exact path="/projects" component={ProjectsPage} />
                <Route path="/projects/:id" component={ProjectDetailsPage} />
                <Route path="/my-tasks" component={MyTasksPage} />
              </main>
            </div>
          </>
        ) : (
          <Redirect to="/login" />
        )}
      </Switch>
    </Router>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;