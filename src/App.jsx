import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Loyout from './Layout/Loyout'
import Home from './page/Home'
import About from './page/About'
import ERROR from './ERROR'
import Careers from './page/Careers'
import Career from "./page/Career"
import Contact from './page/Contack'
function App() {
  const router = createBrowserRouter([
   {
    path:"/",
    element:<Loyout />,
    children:[
      {
        index:true,
        element:<Home/>
      },
      {
        path:"/about",
       element:<About/>

      },
      {
        path:"/careers",
       element:<Careers/>

      },
      {
        path:"/career",
       element:<Career/>

      },
       {
        path:"/contact",
       element:<Contact/>

      }
    ]
   },{
    path:"*",
  element:<ERROR/>
   }

  ])
  return <RouterProvider router={router}/>
}

export default App
