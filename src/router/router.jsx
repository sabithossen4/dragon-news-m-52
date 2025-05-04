import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import CategoryNews from "../pages/CategoryNews";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayouts from "../layouts/AuthLayouts";
import PrivateRoute from "../provider/PrivateRoute";
import NewsDetails from './../pages/NewsDetails';


export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      { path: "/", Component: Home },
      {
        path: "/category/:id",
        Component: CategoryNews,
        loader: () => fetch("/news.json"),
      },
      { path: "/about", element: <h1>Hello About</h1> },
      { path: "/carrer", element: <h1>Hello Carrer</h1> },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayouts ,
    children: [
      {
        path: "/auth/login",
        Component: Login,
      },
      {
        path: "/auth/register",
        Component: Register,
      },
    ],
  },
  { path: "/news-details/:id",    
    element: <PrivateRoute>
      <NewsDetails></NewsDetails>
    </PrivateRoute>,
    loader: () => fetch('/news.json'),
  },
]);
