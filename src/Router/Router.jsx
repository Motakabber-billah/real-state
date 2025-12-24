import { createBrowserRouter } from "react-router-dom";
import Root from "../Root/Root";
import Home from "../Pages/Home/Home";
import UpdateProfile from "../Pages/UpdateProfile/UpdateProfile";
import Registration from "../Pages/Registration/Registration";
import Login from "../Pages/Login/Login";
import UserProfile from "../Pages/UserProfile/UserProfile";


const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <Root></Root>,
            children:[
                {
                    path: '/',
                    element: <Home></Home>,
                },
                {
                    path: '/updateprofile',
                    element: <UpdateProfile></UpdateProfile>,
                },
                {
                    path: '/registration',
                    element: <Registration></Registration>,
                },
                {
                    path: '/login',
                    element: <Login></Login>,
                },
                {
                    path: '/userprofile',
                    element: <UserProfile></UserProfile>
                }
            ]
           
        }
    ]
)

export default router;