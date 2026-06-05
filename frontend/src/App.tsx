import { Route, Routes } from "react-router-dom";
import "./globals.css";
import RootLayout from "./layouts/RootLayout";
import HomePage from "./shared/pages/HomePage";
import ServicesSection from "./shared/components/ServicesSection";
import AboutUsSection from "./shared/components/aboutUsSection";
import ContactUsPage from "./shared/pages/ContactUsPage";
import SignIn from "./shared/pages/SignIn";
import SignUp from "./shared/pages/SignUp";
import { Toaster } from "sonner";
import UserLayout from "./layouts/UserLayout";
import AuthLayout from "./layouts/AuthLayout";
import AuthRoute from "./app/Router/AuthRoute";
import ProtectedRouter from "./app/Router/ProtectedRouter";
import WorkSpace from "./features/user/pages/WorkSpace";
import AssignmentsOverview from "./features/user/pages/AssignmentsOverview";
import TaskWorkspace from "./features/user/pages/TaskWorkspace";
import TheoremsOverview from "./features/user/pages/TheoremsOverview";
import TheoremDetails from "./features/user/pages/TheoremDetails";
import AssignmentDetails from "./features/user/pages/AssignmentDetails";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./features/admin/pages/AdminDashboard";
import StudentsOverview from "./features/admin/pages/StudentsOverview";
import ProtectedRouterAdmin from "./app/Router/ProtectedRouterAdmin";
import UnderDevelopment from "./shared/components/UnderDevelopment";
import MathTheoremsEditor from "./features/admin/pages/MathTheoremsEditor";
import CreateAssignement from "./features/admin/pages/CreateAssignement";
import Settings from "./features/user/pages/Settings";
import ChatBot from "./features/user/pages/ChatBot";
import Chatbot1 from "./features/user/pages/Chatbot1";

function App() {
  return (
    <main className="">
      <Routes>
        {/* =========================
            Public Routes (accessible to all users)
            - No authentication required
          ========================== */}
        <Route element={<RootLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/offers" element={<HomePage />} />
          <Route path="/services" element={<ServicesSection />} />
          <Route path="/aboutUs" element={<AboutUsSection />} />
          <Route path="/contactUs" element={<ContactUsPage />} />
        </Route>

        {/* =========================
              Authentication Routes (guest only)
              - Accessible only when user is NOT authenticated
              - Redirect authenticated users to their workspace
          ========================== */}
        <Route element={<AuthRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/SignIn" element={<SignIn />} />
            <Route path="/SignUp" element={<SignUp />} />
          </Route>
        </Route>

        {/* =========================
              User Private Routes
              - Require a valid authenticated session (If not authenticated → redirect to SignIn)
            ========================== */}
        <Route element={<ProtectedRouter />}>
          <Route element={<UserLayout />}>
            <Route path="/user" element={<WorkSpace />} />
            <Route path="/user/theorems" element={<TheoremsOverview />} />
            <Route
              path="/user/theorems/:theoremId"
              element={<TheoremDetails />}
            />
            <Route path="/user/assignments" element={<AssignmentsOverview />} />
            <Route
              path="/user/assignments/:theoremId/:assignmentId"
              element={<AssignmentDetails />}
            />
            <Route
              path="/user/assignments/:theoremId/:assignmentId/:taskId"
              element={<TaskWorkspace />}
            />
            <Route path="/user/exams" element={<UnderDevelopment />} />
            <Route path="/user/games" element={<UnderDevelopment />} />
            <Route path="/user/chatbot" element={<ChatBot />} />
            <Route path="/user/settings" element={<Settings />} />
          </Route>
        </Route>

        {/* =========================
            Admin Private Routes
            - Require authenticated session (If NOT authenticated → redirect to SignIn)
            - Require admin role/permission (If authenticated but NOT admin → redirect to user interface)
          ========================== */}
        <Route element={<ProtectedRouterAdmin />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/students" element={<StudentsOverview />} />
            <Route path="/admin/analytics" element={<UnderDevelopment />} />
            <Route path="/admin/theorems" element={<TheoremsOverview />} />
            <Route
              path="/admin/createTheorem"
              element={<MathTheoremsEditor />}
            />
            <Route
              path="/admin/theorems/:theoremId"
              element={<TheoremDetails />}
            />
            <Route
              path="/admin/assignments"
              element={<AssignmentsOverview />}
            />
            <Route
              path="/admin/assignments/:theoremId/:assignmentId"
              element={<AssignmentDetails />}
            />
            <Route
              path="/admin/assignments/:theoremId/:assignmentId/:taskId"
              element={<TaskWorkspace />}
            />
            <Route
              path="/admin/createTask/:theoremId/:assignmentId"
              element={<CreateAssignement />}
            />
            <Route
              path="/admin/createTask/:theoremId/:assignmentId/:taskId"
              element={<CreateAssignement />}
            />
            <Route path="/admin/exams" element={<UnderDevelopment />} />
            <Route path="/admin/achievements" element={<UnderDevelopment />} />
            <Route path="/admin/support" element={<UnderDevelopment />} />
            <Route path="/admin/chatbot" element={<ChatBot />} />
            <Route path="/admin/settings" element={<Settings />} />
          </Route>
        </Route>
      </Routes>
      <Toaster />
    </main>
  );
}

export default App;
