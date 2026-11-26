import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import About from "./components/about.jsx";
import Home from "./components/home.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Contact from "./components/contact.jsx";
import User from "./components/User/user.jsx";
import Github, {githubLoader} from "./components/github.jsx";

// const router = createBrowserRouter([
//   {
//     path:'/',
//     element:<App/>,
//     children:[
//       {
//         path:'',
//         element:<Home/>,
//       },
//       {
//         path:"about",
//         element:<About/>
//       }
//     ]
//   }
// ])

// SAME AS ABOVE
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="user/:userId" element={<User />} />
      <Route
      loader={githubLoader}
      path="github"
      element={<Github/>}
      />
      {/* <Route path="github" element={<Github/>}/> */}
    </Route>,
  ),
);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
