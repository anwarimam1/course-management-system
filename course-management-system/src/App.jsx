import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/Layout";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Cart from "./pages/Cart";
import CourseList from "./pages/CourseList";
import "./App.css";
import AddCourse from "./pages/AddCourse";
import CourseDetails from "./components/course/CourseDetails";
import UpdateCourse from "./pages/UpdateCourse";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import PrivateRoute from "./components/routes/PrivateRoute";

const App = () => {
  let MyRouter = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <CourseList />,
        },
        {
          path: "course/:id",
          element: <CourseDetails />,
        },
        {
          path: "update/:id",
          element: <UpdateCourse />,
        },
        {
          path: "/add",
          element: <PrivateRoute>
              <AddCourse />
          </PrivateRoute>,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "signup",
          element: <SignUp />,
        },
        {
          path: "cart",
          element: <ProtectedRoute>
              <Cart />
          </ProtectedRoute>,
        },
      ],
    },
  ]);
  return <RouterProvider router={MyRouter}></RouterProvider>;
};

export default App;
