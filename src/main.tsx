
import { createRoot } from 'react-dom/client';
import { Outlet, RouterProvider, createBrowserRouter, useNavigate } from 'react-router';
import {Provider} from 'react-redux'

import App from './App';
import { routesSection } from './routes/sections';
import { ErrorBoundary } from './routes/components'; 
import { store } from './hook/redux/store';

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
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
 