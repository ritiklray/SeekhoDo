import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { SignUp } from "./pages/SignUp";
import { ProfileSetup } from "./pages/ProfileSetup";
import { ExperienceLevel } from "./pages/ExperienceLevel";
import { AIInterview } from "./pages/AIInterview";
import { Dashboard } from "./pages/Dashboard";
import { ExploreSkills } from "./pages/ExploreSkills";
import { ExchangeRequest } from "./pages/ExchangeRequest";
import { ContractAgreement } from "./pages/ContractAgreement";
import { ViewRequest } from "./pages/ViewRequest";
import { ExchangeInProgress } from "./pages/ExchangeInProgress";
import { Review } from "./pages/Review";
import { PublicProfile } from "./pages/PublicProfile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/profile-setup",
    element: <ProfileSetup />,
  },
  {
    path: "/experience-level",
    element: <ExperienceLevel />,
  },
  {
    path: "/ai-interview",
    element: <AIInterview />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/explore",
    element: <ExploreSkills />,
  },
  {
    path: "/exchange-request/:userId",
    element: <ExchangeRequest />,
  },
  {
    path: "/contract/:userId",
    element: <ContractAgreement />,
  },
  {
    path: "/request/:requestId",
    element: <ViewRequest />,
  },
  {
    path: "/exchange/:exchangeId",
    element: <ExchangeInProgress />,
  },
  {
    path: "/review/:exchangeId",
    element: <Review />,
  },
  {
    path: "/profile/:userId",
    element: <PublicProfile />,
  },
]);