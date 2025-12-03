import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import AppLayout from "./layout/AppLayout";
import SidebarLayout from "./layout/SidebarLayout";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <AppLayout ProtectedApp={SidebarLayout} />
      </Router>
    </AuthProvider>
  );
};

export default App;
