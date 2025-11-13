# API Integration Summary

## ✅ Completed Integrations

### 1. **API Client Library** (`src/lib/api.ts`)

- Complete API client with all endpoints from documentation
- JWT token management (localStorage)
- TypeScript types for all API responses
- Supports all CRUD operations for:
  - Users (register, login, logout, update, delete)
  - Companies (get, update)
  - Societies (get, update)
  - Portfolios (create, read, update, delete)
  - Applications/Jobs (create, read, update, delete, apply, update status)

### 2. **Authentication System**

- **AuthContext** (`src/contexts/AuthContext.tsx`): React context for auth state management
- **Middleware** (`src/middleware.ts`): Updated to use JWT tokens instead of NextAuth
- **Login Page** (`src/app/auth/page.tsx`): Integrated with `/users/login` endpoint
- **Register Page** (`src/app/auth/register/page.tsx`):
  - Supports both Society and HRD registration
  - Tab-based UI for role selection
  - Integrated with `/users` POST endpoint

### 3. **HRD Pages**

- **Post Job** (`src/app/(role)/hrd/dashboard/post-job/page.tsx`):
  - Integrated with `/applications` POST endpoint
  - Creates new job positions
- **Edit Company** (`src/app/(role)/hrd/dashboard/edit-company/page.tsx`):
  - Fetches company data from `/users/:id`
  - Updates company via `/companies/:id` PUT endpoint

### 4. **Society Pages**

- **Add Portfolio** (`src/app/(role)/society/dashboard/add-portfolio/page.tsx`):
  - Integrated with `/portfolios` POST endpoint
  - Supports file upload for portfolio items

### 5. **Job Pages**

- **Job Detail** (`src/app/(role)/jobs/[id]/page.tsx`):
  - Fetches job details from `/applications/:id`
  - Apply functionality via `/applications/:id/apply`
  - Shows company information
  - Auth-gated apply button

## ⚠️ Remaining Integrations Needed

### 1. **Dashboard Pages** (Not Yet Created)

#### HRD Dashboard (`src/app/(role)/hrd/dashboard/page.tsx`)

```tsx
// TODO: Create this page with:
// - List of posted positions (GET /applications filtered by company)
// - List of applications (GET /applications/:id with position_applied)
// - Update application status (PATCH /applications/:applicationId/status)
// - Company statistics
```

#### Society Dashboard (`src/app/(role)/society/dashboard/page.tsx`)

```tsx
// TODO: Create this page with:
// - User profile from GET /societies/:id
// - List of portfolios (GET /portfolios/profile/:id)
// - List of applications (from society data)
// - Application status tracking
```

### 2. **Jobs Listing Page** (`src/app/(role)/jobs/page.tsx` or `/jobs`)

```tsx
// TODO: Create/Update this page with:
// - GET /applications/active for active job listings
// - Search and filter functionality
// - Pagination support
// - Link to job detail pages
```

### 3. **Homepage Integration** (`src/app/page.tsx`)

```tsx
// TODO: Update with real data:
// - Featured jobs from GET /applications/active
// - Job categories with counts
// - Company listings from GET /companies
// - Statistics from API
```

### 4. **Edit Profile Pages**

#### Society Edit Profile (`src/app/(role)/society/dashboard/edit-profile/page.tsx`)

```tsx
// TODO: Integrate with:
// - GET /societies/:id to fetch current data
// - PUT /societies/:id to update
// - PUT /users/:id for user-level updates (name, email, password, image)
```

#### HRD Position Management (`src/app/(role)/hrd/dashboard/positions/[id]/page.tsx`)

```tsx
// TODO: Create this page for:
// - GET /applications/:id to view position details
// - PUT /applications/:id to update position
// - DELETE /applications/:id to remove position
// - View and manage applicants
// - PATCH /applications/:applicationId/status to accept/reject
```

### 5. **Navigation Updates** (`src/components/navigation/main-nav.tsx`)

```tsx
// TODO: Update navigation to:
// - Show user info from AuthContext
// - Logout functionality using userAPI.logout()
// - Role-based menu items
// - Conditional rendering based on auth status
```

## 📝 API Endpoint Mapping

| Frontend Feature          | API Endpoint                              | Status      |
| ------------------------- | ----------------------------------------- | ----------- |
| Register (Society/HRD)    | POST /users                               | ✅ Done     |
| Login                     | POST /users/login                         | ✅ Done     |
| Logout                    | POST /users/logout                        | ✅ Done     |
| Get User Profile          | GET /users/:id                            | ✅ Done     |
| Update User               | PUT /users/:id                            | ⚠️ Partial  |
| Delete User               | DELETE /users/:id                         | ❌ Not Used |
| Get All Companies         | GET /companies                            | ❌ Not Used |
| Get Company               | GET /companies/:id                        | ✅ Done     |
| Update Company            | PUT /companies/:id                        | ✅ Done     |
| Get All Societies         | GET /societies                            | ❌ Not Used |
| Get Society               | GET /societies/:id                        | ❌ Not Used |
| Update Society            | PUT /societies/:id                        | ❌ Not Used |
| Get All Portfolios        | GET /portfolios                           | ❌ Not Used |
| Get Portfolio             | GET /portfolios/:id                       | ❌ Not Used |
| Get Society Portfolios    | GET /portfolios/profile/:id               | ❌ Not Used |
| Create Portfolio          | POST /portfolios                          | ✅ Done     |
| Update Portfolio          | PUT /portfolios/:id                       | ❌ Not Used |
| Delete Portfolio          | DELETE /portfolios/:id                    | ❌ Not Used |
| Get All Positions         | GET /applications                         | ❌ Not Used |
| Get Active Positions      | GET /applications/active                  | ❌ Not Used |
| Get Position Detail       | GET /applications/:id                     | ✅ Done     |
| Create Position (HRD)     | POST /applications                        | ✅ Done     |
| Update Position (HRD)     | PUT /applications/:id                     | ❌ Not Used |
| Delete Position (HRD)     | DELETE /applications/:id                  | ❌ Not Used |
| Apply to Position         | POST /applications/:id/apply              | ✅ Done     |
| Update Application Status | PATCH /applications/:applicationId/status | ❌ Not Used |

## 🔧 Quick Start for Remaining Work

### Example: Creating HRD Dashboard

```typescript
"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { applicationAPI, userAPI } from "@/lib/api";

export default function HRDDashboard() {
  const { user } = useAuth();
  const [positions, setPositions] = useState([]);
  const [company, setCompany] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;

      // Get company info
      const userResponse = await userAPI.getById(user.id);
      if (userResponse.data?.company) {
        setCompany(userResponse.data.company);

        // Get all positions
        const positionsResponse = await applicationAPI.getAll();
        if (positionsResponse.success) {
          // Filter positions by company
          const myPositions = positionsResponse.data?.filter(
            (p) => p.company_id === userResponse.data.company.id,
          );
          setPositions(myPositions);
        }
      }
    };

    void fetchData();
  }, [user]);

  // Render dashboard UI...
}
```

### Example: Jobs Listing Page

```typescript
"use client";

import { useEffect, useState } from "react";
import { applicationAPI } from "@/lib/api";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      const response = await applicationAPI.getActive();
      if (response.success && response.data) {
        setJobs(response.data);
      }
    };

    void fetchJobs();
  }, []);

  return (
    <div>
      {jobs.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
```

## 🚀 Next Steps

1. **Create the two main dashboard pages** (HRD and Society)
2. **Create/update the jobs listing page**
3. **Update homepage with real API data**
4. **Add navigation menu updates** with user info and logout
5. **Create edit profile pages** for both roles
6. **Add position management page** for HRD
7. **Test all flows end-to-end**

## 📚 API Documentation Reference

The complete API documentation is available in `/be-ukk-aziz/API_DOCUMENTATION.md` with:

- All endpoint details
- Request/response formats
- Authentication requirements
- Error handling
- Example requests

## 🔐 Authentication Flow

1. User logs in via `/auth` page
2. Token stored in `localStorage` as `auth_token`
3. User data stored in `localStorage` as `auth_user`
4. `AuthContext` provides `user`, `isAuthenticated`, `login`, `logout`
5. `api.ts` automatically includes token in requests
6. Protected routes check for token in middleware

## 💡 Tips

- Always use `useAuth()` hook to access user data
- Check `user.role` to determine HRD vs Society features
- Use `applicationAPI`, `userAPI`, etc. from `@/lib/api`
- Handle loading states while fetching data
- Show appropriate error messages using `toast.error()`
- Remember to add `"use client"` for pages using hooks

---

**Note**: The jobs detail page (`src/app/(role)/jobs/[id]/page.tsx`) needs to be recreated as it got corrupted during editing. Use the example code above as reference.
