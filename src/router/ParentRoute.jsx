import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../Layout/Dashboardlayout";
import ProtectedRoute from "./ProtectedRoute";
import Auth from "../pages/auth/Auth";

// Projects
import Projects from "../pages/properties/projects/Projects";
import ProjectForm from "../pages/properties/projects/ProjectForm";
import ProjectDetail from "../pages/properties/projectDetail/ProjectDetail";

// Events
import EventList from "../pages/events/EventList";
import EventDetail from "../pages/events/EventDetail";
import EventForm from "../pages/events/EventForm";

// Schemes
import Schemes from "../pages/schemes/Schemes";
import SchemeForm from "../pages/schemes/SchemeForm";

// Placeholders — to be built
import Documents from "../pages/documents/Documents";
import Calculators from "../pages/calculators/Calculators";
import Analytics from "../pages/analytics/Analytics";
import NotFound from "../pages/NotFound";
import Faqs from "../pages/faqs/Faqs";
import FaqForm from "../pages/faqs/FaqForm";
import Marketing from "../pages/faqs/marketing/Marketing";

const ParentRoute = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/projects" replace />} />
      <Route path="/login" element={<Auth />} />
      <Route path="*" element={<NotFound />} />

      <Route element={<ProtectedRoute name={DashboardLayout} />}>
        {/* Default redirect */}
        <Route index element={<Navigate to="/projects" replace />} />

        {/* Projects */}
        <Route path="projects" element={<ProtectedRoute name={Projects} />} />
        <Route path="projects/new" element={<ProtectedRoute name={ProjectForm} />} />
        <Route path="projects/:id/edit" element={<ProtectedRoute name={ProjectForm} />} />
        <Route path="projects/:id" element={<ProtectedRoute name={ProjectDetail} />} />

        {/* Events */}
        <Route path="events" element={<ProtectedRoute name={EventList} />} />
        <Route path="events/new" element={<ProtectedRoute name={EventForm} />} />
        <Route path="events/:eventId" element={<ProtectedRoute name={EventDetail} />} />
        <Route path="events/:id/edit" element={<ProtectedRoute name={EventForm} />} />

        {/* Documents */}
        <Route path="documents" element={<ProtectedRoute name={Documents} />} />

        {/* Schemes */}
        <Route path="schemes" element={<ProtectedRoute name={Schemes} />} />
        <Route path="schemes/new" element={<ProtectedRoute name={SchemeForm} />} />
        <Route path="schemes/:year/:quarter/edit" element={<ProtectedRoute name={SchemeForm} />} />

        {/* FAQs / Training Modules */}
        <Route path="faqs" element={<ProtectedRoute name={Faqs} />} />
        <Route path="faqs/new" element={<ProtectedRoute name={FaqForm} />} />
        <Route path="faqs/:id/edit" element={<ProtectedRoute name={FaqForm} />} />
        <Route path="faqs/marketing" element={<ProtectedRoute name={Marketing} />} />

        {/* Calculators */}
        <Route path="calculators" element={<ProtectedRoute name={Calculators} />} />

        {/* Analytics */}
        <Route path="analytics" element={<ProtectedRoute name={Analytics} />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default ParentRoute;
