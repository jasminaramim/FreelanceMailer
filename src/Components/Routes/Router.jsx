import { createBrowserRouter } from "react-router-dom";
import Home from "../Home/Home";
import MainLayoute from "../Layoutes/MainLayout";


export const router = createBrowserRouter([
 {
    path: "/",
    element: <MainLayoute />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      
    ],
    
  },

]);
