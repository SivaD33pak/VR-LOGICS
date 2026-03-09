import { createBrowserRouter } from "react-router";
import Root from "./routes/Root";
import Home from "./routes/Home";
import ServiceDetails from "./routes/ServiceDetails";
import Growth from "./routes/Growth";
import SubCategoryPage from "./routes/SubCategoryPage";
import SocialMediaMarketing from "./routes/SocialMediaMarketing";
import AboutUs from "./routes/AboutUs";
import Team from "./routes/Team";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "services", Component: ServiceDetails },
      { path: "growth", Component: Growth },
      { path: "service/social-media-marketing", Component: SocialMediaMarketing },
      { path: "service/:slug", Component: SubCategoryPage },
      { path: "company/about", Component: AboutUs },
      { path: "company/team", Component: Team },
      { path: "about", Component: AboutUs },
      { path: "company/:slug", Component: SubCategoryPage },
    ],
  },
]);
