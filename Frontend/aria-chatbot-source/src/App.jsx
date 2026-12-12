import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useApp } from './context/AppContext';
import Toasts from './components/Toasts';

// Layouts
import UserLayout from './components/UserLayout';
import AdminLayout from './components/AdminLayout';

// Public
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// User
import Dashboard from './pages/user/Dashboard';
import Profile from './pages/user/Profile';
import Chatbot from './pages/user/Chatbot';
import ServiceDirectory from './pages/user/ServiceDirectory';
import ServiceDetails from './pages/user/ServiceDetails';
import Tickets from './pages/user/Tickets';
import CreateTicket from './pages/user/CreateTicket';
import TicketDetails from './pages/user/TicketDetails';
import ChatHistory from './pages/user/ChatHistory';
import ConversationDetails from './pages/user/ConversationDetails';
import Feedback from './pages/user/Feedback';
import MyFeedback from './pages/user/MyFeedback';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import UserList from './pages/admin/UserList';
import UserDetails from './pages/admin/UserDetails';
import Roles from './pages/admin/Roles';
import ServiceCategories from './pages/admin/ServiceCategories';
import FAQs from './pages/admin/FAQs';
import ContentEditor from './pages/admin/ContentEditor';
import IntentManager from './pages/admin/IntentManager';
import EntityManager from './pages/admin/EntityManager';
import TrainingFallback from './pages/admin/TrainingFallback';
import TicketQueue from './pages/admin/TicketQueue';
import AdminTicketDetails from './pages/admin/AdminTicketDetails';
import ConversationMonitor from './pages/admin/ConversationMonitor';
import Reports from './pages/admin/Reports';
import FeedbackAnalysis from './pages/admin/FeedbackAnalysis';
import AuditLogs from './pages/admin/AuditLogs';

function RequireAuth({ children, admin }) {
  const { user } = useApp();
  const location = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (admin && !['admin', 'agent'].includes(user.role)) return <Navigate to="/app/dashboard" replace />;
  return children;
}

export default function App() {
  return (
    <>
      <Toasts />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* User portal */}
        <Route path="/app" element={<RequireAuth><UserLayout /></RequireAuth>}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="chat" element={<Chatbot />} />
          <Route path="services" element={<ServiceDirectory />} />
          <Route path="services/:id" element={<ServiceDetails />} />
          <Route path="tickets" element={<Tickets />} />
          <Route path="tickets/new" element={<CreateTicket />} />
          <Route path="tickets/:id" element={<TicketDetails />} />
          <Route path="history" element={<ChatHistory />} />
          <Route path="history/:id" element={<ConversationDetails />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="feedback/my" element={<MyFeedback />} />
        </Route>

        {/* Admin portal */}
        <Route path="/admin" element={<RequireAuth admin><AdminLayout /></RequireAuth>}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UserList />} />
          <Route path="users/roles" element={<Roles />} />
          <Route path="users/:id" element={<UserDetails />} />
          <Route path="content" element={<ServiceCategories />} />
          <Route path="content/faqs" element={<FAQs />} />
          <Route path="content/editor" element={<ContentEditor />} />
          <Route path="agent" element={<IntentManager />} />
          <Route path="agent/entities" element={<EntityManager />} />
          <Route path="agent/training" element={<TrainingFallback />} />
          <Route path="tickets" element={<TicketQueue />} />
          <Route path="tickets/:id" element={<AdminTicketDetails />} />
          <Route path="conversations" element={<ConversationMonitor />} />
          <Route path="reports" element={<Reports />} />
          <Route path="reports/feedback" element={<FeedbackAnalysis />} />
          <Route path="reports/audit" element={<AuditLogs />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
