
import type { RouteObject } from 'react-router';

import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

import { AuthLayout } from '../layouts/auth/index';
import { DashboardLayout } from '../layouts/dashboard';


import { SnackbarProvider } from 'notistack';

// ----------------------------------------------------------------------

export const DashboardPage = lazy(() => import('../pages/dashboard'));
export const CuDanPage = lazy(() => import('../pages/cuDan'));
export const TaiKhoanPage = lazy(() => import('../pages/taiKhoan'));
export const NguoiThanPage = lazy(() => import('../pages/nguoiThan'));
export const SignInPage = lazy(() => import('../pages/sign-in'));
export const Page404 = lazy(() => import('../pages/page-not-found'));
export const ThongTinPage = lazy(() => import('../pages/thongTin'))


const renderFallback = () => (
  <Box
    sx={{
      display: 'flex',
      flex: '1 1 auto',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <LinearProgress
      sx={{
        width: 1,
        maxWidth: 320,
        bgcolor: (theme) => varAlpha(theme.vars.palette.text.primaryChannel, 0.16),
        [`& .${linearProgressClasses.bar}`]: { bgcolor: 'text.primary' },
      }}
    />
  </Box>
);

export const routesSection: RouteObject[] = [
  {
    element: (
      <DashboardLayout>
        <Suspense fallback={renderFallback()}>
          <SnackbarProvider maxSnack={3}>
            <Outlet />
          </SnackbarProvider>
        </Suspense>
      </DashboardLayout>
    ),
    children: [
      { index: true,path: 'admin', element: <DashboardPage /> },
      { path: 'admin/cuDan', element: <CuDanPage /> },
      { path: 'admin/nguoiThan', element: <NguoiThanPage /> },
      { path: 'admin/taiKhoan', element: <TaiKhoanPage /> },
      { path: 'nguoiThan', element: <NguoiThanPage /> },
      { path: 'cuDan', element: <CuDanPage /> },
      {path : 'admin/baocao', element : <ThongTinPage/>}
    ],
  },
  {
    path: 'sign-in',
    element: (
      <AuthLayout>
        <SignInPage />
      </AuthLayout>
    ),
  },
  {
    path: '404',
    element: <Page404 />,
  },
  { path: '*', element: <Page404 /> },
];
