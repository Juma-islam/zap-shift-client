import { createBrowserRouter } from "react-router";
import Roots from "../Router/Roots";
import Home from '../Pages/Home'
import Coverage from "../Pages/Coverage/Coverage";
import AuthLayouts from "./AuthLayouts";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import PrivateRouter from "../Router/PrivateRouter";
import Rider from "../Pages/Rider/Rider";
import SendParcel from "../Pages/SendParcel/SendParcel";

const router = createBrowserRouter([
  {
    path: "/",
   Component : Roots,
   children : [
    {
        index: true,
        Component: Home
    },
    {
path: 'rider', 
element: <PrivateRouter><Rider></Rider></PrivateRouter>
    },
    {
path: '/send-parcel', 
element: <PrivateRouter><SendParcel></SendParcel></PrivateRouter>
    },
   {
    path: "/coverage",
    Component: Coverage,
    loader: ()=> fetch("/warehouses.json").then(res => res.json())
   },
   ]
  },
  {
    path: "/",
    Component: AuthLayouts,
    children: [
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/register',
        Component: Register
      }
    ]
  }
]);


export default router;