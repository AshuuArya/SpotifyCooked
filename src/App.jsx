import { Outlet, NavLink } from 'react-router-dom';
import ThemeToggle from './components/layout/ThemeToggle';
import { useAuth } from './contexts/AuthContext';
import { Button } from './components/ui/button';
import ErrorBoundary from './components/common/ErrorBoundary';

function App() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <header className="container mx-auto flex h-16 items-center justify-between p-4 border-b">
        <nav className="flex items-center gap-6">
          <NavLink to="/dashboard" className={({ isActive }) => `text-lg font-medium ${isActive ? '' : 'text-muted-foreground'} transition-colors hover:text-foreground`}>
            Dashboard
          </NavLink>
          <NavLink to="/roast" className={({ isActive }) => `text-lg font-medium ${isActive ? '' : 'text-muted-foreground'} transition-colors hover:text-foreground`}>
            Roast Me
          </NavLink>
        </nav>
        <div className="flex items-center gap-4">
          {isAuthenticated && <Button variant="ghost" onClick={logout}>Logout</Button>}
          <ThemeToggle />
        </div>
      </header>
      <main>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;