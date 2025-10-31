import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from './pages/Layout'


const Router=()=>{
const routers = createBrowserRouter([
    {path:"/",
        element:<Layout/>
    }
])

return <RouterProvider router={routers}/>
}


export default Router