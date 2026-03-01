import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CreatePost from './pages/CreatePost.jsx'
import Posts from './pages/Posts.jsx'

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: <CreatePost />
            },
            {
                path: '/posts',
                element: <Posts />
            }
        ]
    }
])


createRoot(document.getElementById('root')).render(
  
    <RouterProvider router={router}/>
  
)
