import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Homepage from "./routes/Homepage.jsx"
import PostListPage from "./routes/PostListPage.jsx"
import Write from "./routes/Write.jsx"
import LoginPage from "./routes/LoginPage.jsx"
import RegisterPage from "./routes/RegisterPage.jsx"

import { createBrowserRouter,RouterProvider } from "react-router-dom";
import MainLayout from './layouts/Mainlayout.jsx'
import { ClerkProvider } from '@clerk/clerk-react'
import SinglePostPage from './routes/SinglePostPage.jsx'

// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error('Missing Publishable Key')
}


const router = createBrowserRouter([
  {
    element:<MainLayout/>,
    children: [
        {
          path: "/",
          element: <Homepage/>,
        },
        {
          path: "/posts",
          element: <PostListPage/>,
        },
        {
          path: "/:slug",
          element: <PostListPage/>,
        },
        {
          path: "/write",
          element: <Write/>,
        },
        {
          path: "/login",
          element: <LoginPage/>,
        },
        {
          path: "/register",
          element: <RegisterPage/>,
        },
        {
          path: "/test",
          element: <SinglePostPage/>,
        },
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <RouterProvider router={router} />
    </ClerkProvider>
  </StrictMode>,
)
