import config from "../config";
import React from "react"
import { Navigate } from "react-router-dom"

// Authentication related pages
import Login from "../pages/Authentication/Login"
import Logout from "../pages/Authentication/Logout"

// Dashboard
import Dashboard from "../pages/Dashboard";
import BackgroundVoice from "pages/Background-Voices/Background-Voices/Index";
import NumberSearch from "pages/Numbers/Search";
import Company from "pages/Company/Company/Index";
import Numbers from "pages/Numbers/Number/Index";
import Agents from "pages/Agents/Agents/Index";
import CreateCampaign from "pages/Campaigns/Create";
import Campaigns from "pages/Campaigns/List/Index";
import CampaignDetails from "pages/Campaigns/Details/Index";

const authProtectedRoutes = [
  { path: "/dashboard", component: <Dashboard />, permission: 'ManageDashboard', },
  { path: "/companies", component: <Company />, permission: 'ManageCompanies', },
  { path: "/background-voices", component: <BackgroundVoice />, permission: 'ManageBackgroundVoice', },
  { path: "/number/search", component: <NumberSearch />, permission: 'ManageNumbers', },
  { path: "/number", component: <Numbers />, permission: 'ManageNumbers', },
  { path: "/agents", component: <Agents />, permission: 'ManageAgents', },
  { path: "/campaigns", component: <Campaigns />, permission: 'ManageCampaigns' },
  { path: "/campaigns/create", component: <CreateCampaign />, permission: 'ManageCampaigns' },
  { path: "/campaigns/:id", component: <CampaignDetails />, permission: 'ManageCampaigns' },
  // this route should be at the end of all other routes
  {
    path: "/",
    exact: true,
    permission: 'ManageDashboard',
    component: < Navigate to="/dashboard" />,
  },
]

const publicRoutes = [
  { path: "/logout", component: <Logout /> },
  { path: "/login", component: <Login /> },
]

export { authProtectedRoutes, publicRoutes }

