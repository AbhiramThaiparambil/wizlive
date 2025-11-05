import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/Layout";
import LandingPage from "./components/LandingPage";
import VideoChat from "./components/VideoChat";

const Router = () => {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <LandingPage />,
        },
        {
          path: "/chat",
          element: <VideoChat />,
        },
      ],
    },
  ]);

  return <RouterProvider router={routers} />;
};

export default Router;
