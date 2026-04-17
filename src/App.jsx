import { BrowserRouter as Router } from "react-router-dom";
import { Authenticator } from "@aws-amplify/ui-react";
import ParentRoute from "./router/ParentRoute";
import ContextProvider from "./context/ContextProvider";
import { Toaster } from "sonner";
const App = () => {
  return (
    <Authenticator.Provider>
      <ContextProvider>
        <Router>
          <Toaster
            position="top-right"
            richColors
            toastOptions={{
              style: {
                borderRadius: "14px",
                fontSize: "14px",
              },
            }}
          />
          <ParentRoute />
        </Router>
      </ContextProvider>
    </Authenticator.Provider>
  );
};

export default App;
