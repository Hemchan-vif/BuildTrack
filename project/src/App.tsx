import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import './App.css';

// Layouts
import { DashboardShell } from '@/components/layout/DashboardShell';

// Pages
import LandingPage from '@/pages/LandingPage';
import RegisterPage from '@/pages/RegisterPage';
import LoginPage from '@/pages/LoginPage';

// Dashboards
import OrgAdminDashboard from '@/pages/dashboard/OrgAdminDashboard';
import ProjectManagerDashboard from '@/pages/dashboard/ProjectManagerDashboard';
import ClientDashboard from '@/pages/dashboard/ClientDashboard';

// Modules
import ProjectList from '@/pages/projects/ProjectList';
import AnalyticsDashboard from '@/pages/analytics/AnalyticsDashboard';
import BudgetDashboard from '@/pages/budget/BudgetDashboard';
import WorkforceDashboard from '@/pages/workforce/WorkforceDashboard';
import MaterialsDashboard from '@/pages/materials/MaterialsDashboard';
import SiteMonitorDashboard from '@/pages/site-monitor/SiteMonitorDashboard';
import ResourcesDashboard from '@/pages/resources/ResourcesDashboard';
import ProcurementDashboard from '@/pages/procurement/ProcurementDashboard';
import ReportsDashboard from '@/pages/reports/ReportsDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Dashboard Routes with Shell */}
          <Route path="/dashboard" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<OrgAdminDashboard />} />
          </Route>

          {/* Org Admin Routes */}
          <Route path="/projects" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<ProjectList />} />
          </Route>
          <Route path="/projects/:id" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<OrgAdminDashboard />} />
          </Route>

          <Route path="/workforce" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<WorkforceDashboard />} />
          </Route>

          <Route path="/materials" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<MaterialsDashboard />} />
          </Route>

          <Route path="/resources" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<ResourcesDashboard />} />
          </Route>

          <Route path="/budget" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<BudgetDashboard />} />
          </Route>

          <Route path="/procurement" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<ProcurementDashboard />} />
          </Route>

          <Route path="/reports" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<ReportsDashboard />} />
          </Route>

          <Route path="/analytics" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<AnalyticsDashboard />} />
          </Route>

          <Route path="/site-monitor" element={<DashboardShell userRole="org_admin" />}>
            <Route index element={<SiteMonitorDashboard />} />
          </Route>

          {/* Project Manager Routes */}
          <Route path="/pm/dashboard" element={<DashboardShell userRole="project_manager" />}>
            <Route index element={<ProjectManagerDashboard />} />
          </Route>

          {/* Client Routes */}
          <Route path="/client/dashboard" element={<DashboardShell userRole="client" />}>
            <Route index element={<ClientDashboard />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
