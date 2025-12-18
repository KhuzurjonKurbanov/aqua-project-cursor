import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { Layout } from '@/shared/ui';
import {
  SamplesPage,
  SampleDetailPage,
  SampleAddPage,
  ResearchAddPage,
  InventoriesPage,
  InventoryDetailPage,
  InventoryAddPage,
  IndicatorsPage,
  IndicatorDetailPage,
  IndicatorAddPage,
  ErrorPage,
  AuthCallback,
} from '@/pages';
import { AuthProvider } from '../providers';
import { Suspense } from 'react';
import { Spinner } from '@chakra-ui/react';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Navigate to="/samples" replace />,
      },
      // Samples routes
      {
        path: 'samples',
        element: (
          <AuthProvider>
            <Suspense fallback={<Spinner size="xl" color="blue.500" />}>
              <Outlet />
            </Suspense>
          </AuthProvider>
        ),
        errorElement: <ErrorPage />,
        children: [
          {
            index: true,
            element: <SamplesPage />,
          },
          {
            path: 'add',
            element: <SampleAddPage />,
          },
          {
            path: ':id',
            element: <SampleDetailPage />,
          },
          {
            path: ':id/research/add',
            element: <ResearchAddPage />,
          },
        ],
      },
      // Inventories routes
      {
        path: 'inventories',
        element: (
          <AuthProvider>
            <Suspense fallback={<Spinner size="xl" color="blue.500" />}>
              <Outlet />
            </Suspense>
          </AuthProvider>
        ),
        errorElement: <ErrorPage />,
        children: [
          {
            index: true,
            element: <InventoriesPage />,
          },
          {
            path: 'add',
            element: <InventoryAddPage />,
          },
          {
            path: ':id',
            element: <InventoryDetailPage />,
          },
        ],
      },
      // Indicators routes
      {
        path: 'indicators',
        element: (
          <AuthProvider>
            <Suspense fallback={<Spinner size="xl" color="blue.500" />}>
              <Outlet />
            </Suspense>
          </AuthProvider>
        ),
        errorElement: <ErrorPage />,
        children: [
          {
            index: true,
            element: <IndicatorsPage />,
          },
          {
            path: 'add',
            element: <IndicatorAddPage />,
          },
          {
            path: ':id',
            element: <IndicatorDetailPage />,
          },
        ],
      },
      {
        path: 'callback',
        element: <AuthCallback />,
      },
    ],
  },
]);

