import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Route, Router, Switch } from 'wouter';

import { AppLayout } from './components/app-layout';
import { About } from './components/routes/about';
import { Home } from './components/routes/home';
import { Link } from './components/ui/link';

import './index.css';

const queryClient = new QueryClient();

const root = document.getElementById('root');
if (!root) {
  throw new Error('Failed to find root element');
}

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AppLayout>
        <Router>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route>
              <div className="grid place-items-center h-screen">
                <div className="text-center">
                  <div className="text-2xl font-bold mb-4">404 - Page Not Found</div>
                  <Link href="/">Go Home</Link>
                </div>
              </div>
            </Route>
          </Switch>
        </Router>
      </AppLayout>
    </QueryClientProvider>
  </StrictMode>,
);
