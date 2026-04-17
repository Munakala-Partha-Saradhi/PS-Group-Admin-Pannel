import { useEffect, useState } from "react";
import Context from "./Context";
import { getCurrentUser, fetchUserAttributes } from "aws-amplify/auth";

function ContextProvider({ children }) {
  const [user, setUser] = useState(null); // Auth user
  const [authError, setAuthError] = useState(""); // Auth Error
  const [mode, setMode] = useState("admin"); //Auth mode
  const [loginLoading, setLoginLoading] = useState(false); // Auth Loading
  const [loading, setLoading] = useState(true); // loading state globally

  const [project, setProject] = useState({}); //Project

  useEffect(() => {
    // [AUTH BYPASS] Returning dummy user directly
    setUser({
      id: "mock-admin-123",
      username: "admin_user",
      name: "Admin User (Mock)",
      email: "admin@psgroup.in"
    });
    setLoading(false);

    // [REAL AUTH] Uncomment below when backend is ready
    /*
    const fetchUser = async () => {
      try {
        let currentUser = await getCurrentUser();
        const userData = await fetchUserAttributes();
        setUser({
          ...currentUser,
          ...userData,
          name: userData.name || userData.email || currentUser.username,
        });
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
    */
  }, []);

  return (
    <Context.Provider
      value={{
        loading,
        user,
        setUser,
        authError,
        setAuthError,
        mode,
        setMode,
        loginLoading,
        setLoginLoading,
        project,
        setProject,
      }}
    >
      {children}
    </Context.Provider>
  );
}

export default ContextProvider;
