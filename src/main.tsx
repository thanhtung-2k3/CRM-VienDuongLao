import { createRoot } from 'react-dom/client';
import { Outlet, RouterProvider, createBrowserRouter } from 'react-router';
import { Provider } from 'react-redux';

import App from './App';
import { ToastContainer } from 'react-toastify';

import { routesSection } from './routes/sections';
import { ErrorBoundary } from './routes/components';
import { store } from './hook/redux/store';
import { SnackbarProvider } from 'notistack';

// ----------------------------------------------------------------------

const router = createBrowserRouter([
  {
    Component: () => (
      <App>
        <Outlet />
      </App>
    ),
    errorElement: <ErrorBoundary />,
    children: routesSection,
  },
]);

const root = createRoot(document.getElementById('root')!);

root.render(
  <SnackbarProvider>
    <ToastContainer />
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </SnackbarProvider>
);
