import type { RouteObject } from 'react-router';

import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

import { AuthLayout } from '../layouts/auth/index';
import { DashboardLayout } from '../layouts/dashboard';

import { SnackbarProvider } from 'notistack';
import UpdatePass from '../pages/client/updatePass';

// ----------------------------------------------------------------------

export const DashboardPage = lazy(() => import('../pages/dashboard'));
export const CuDanPage = lazy(() => import('../pages/admin/cuDan'));
export const TaiKhoanPage = lazy(() => import('../pages/admin/taiKhoan'));
export const NguoiThanPage = lazy(() => import('../pages/admin/nguoiThan'));
export const SignInPage = lazy(() => import('../pages/sign-in'));
export const Page404 = lazy(() => import('../pages/admin/page-not-found'));
export const BaoCaoPage = lazy(() => import('../pages/admin/baoCao'));
export const CuDanInfo = lazy(() => import('../pages/client/cuDanPage'));
export const ChiPhi = lazy(() => import('../pages/client/chiPhiPage'));
export const BaoCaoUserPage = lazy(() => import('../pages/client/baoCaoPage'));
export const ComingSoon = lazy(() => import('../pages/comingsoon'));
export const BlockedPage = lazy(() => import('../pages/block-account'));
export const HoaDonPage = lazy(() => import('../pages/client/KyThanhToan&HoaDonPage'));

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
      { index: true, path: 'admin', element: <DashboardPage /> },
      { path: 'admin/cuDan', element: <CuDanPage /> },
      { path: 'admin/nguoiThan', element: <NguoiThanPage /> },
      { path: 'admin/taiKhoan', element: <TaiKhoanPage /> },
      { path: 'admin/baocao', element: <BaoCaoPage /> },
      { path: 'admin/hoaDon', element: <HoaDonPage /> },
      { path: 'nguoiThan', element: <NguoiThanPage /> },
      { path: '/', element: <CuDanInfo /> },
      { path: 'chiPhi', element: <ChiPhi /> },
      { path: 'baoCao', element: <BaoCaoUserPage /> },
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
    path: 'reset-password',
    element: (
      <AuthLayout>
        <UpdatePass />
      </AuthLayout>
    ),
  },
  {
    path: 'blocked',
    element: <BlockedPage />,
  },
  {
    path: '404',
    element: <Page404 />,
  },
  {
    path: 'comingsoon',
    element: <ComingSoon />,
  },
  { path: '*', element: <Page404 /> },
];
