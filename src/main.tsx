import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router, ChakraProvider, QueryProvider } from '@/app';
import '@/app/styles/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryProvider>
      <ChakraProvider>
        <RouterProvider router={router} />
      </ChakraProvider>
    </QueryProvider>
  </StrictMode>
);
