# Admin Panel Implementation Plan

This document outlines the systematic plan to implement a comprehensive Admin Panel for the **24efiling** application.

## 1. Architecture & Tech Stack

- **Frontend**: React + Vite + Tailwind CSS + Shadcn UI.
- **Routing**: `react-router-dom` (Nested routes for `/admin`).
- **State Management**: React Context or Zustand (Global Admin State).
- **Backend/Database**: **Supabase** (Recommended) or Firebase.
  - _Note_: We will build the **UI & Frontend Logic** first using mock data. Integration with Supabase will follow once a project is set up.

## 2. Phase 1: Foundation & Routing

- [ ] **Create Admin Layout**: A dedicated layout with a responsive **Sidebar** and **Header**.
- [ ] **Configure Routes**:
  - `/admin/login`: Secure login page.
  - `/admin/dashboard`: Main overview.
  - `/admin/leads`: View "Request Callback" submissions.
  - `/admin/registrations`: View specific service applications (GST, Startup, etc.).
  - `/admin/users`: Manage registered users.
  - `/admin/settings`: Platform settings.
- [ ] **Auth Guard**: Create a `ProtectedAdminRoute` component to redirect unauthenticated users to login.

## 3. Phase 2: Core Modules & UI

### 3.1 Dashboard Module

- **Stats Cards**: Total Leads, Revenue, Active Users, Pending Applications.
- **Charts**: Use `recharts` (already installed) to show:
  - Leads Growth (Line Chart).
  - Service Distribution (Pie Chart).
- **Recent Activity**: List of latest actions.

### 3.2 Lead Management (CRM Lite)

- **Leads Table**: A data table displaying Name, Email, Phone, Service, Date, Status.
- **Status Workflow**: Ability to change status (New -> Contacted -> Converted -> Closed).
- **Filters**: Filter by Service Type (GST, Startup, Trademark).

### 3.3 Application Management

- **Detailed View**: View full details of complex forms (e.g., GST Registration form data).
- **Document Review**: Interface to view uploaded documents (future scope).

## 4. Phase 3: Backend Integration (Supabase)

_Action required from User: Create Supabase Project & Provide Keys._

- [ ] **Database Schema**:
  - `admin_users`: For admin access.
  - `leads`: Storing "Request Callback" form data.
  - `applications`: Storing detailed service applications.
- [ ] **API Integration**: Connect Frontend forms to Supabase `insert` and Admin tables to `select`.

## 5. Immediate Action Plan (Current Session)

1.  **Scaffold Admin Directory**: Create `src/pages/admin` and `src/components/admin`.
2.  **Build Admin Layout**: Implement the Sidebar and generic page structure.
3.  **Implement Dashboard UI**: Create the main overview page with Mock Data charts.
4.  **Implement Leads Page**: Create the table to view inquiries.

---

**Status**: Ready to start Phase 1 & 2 immediately.
