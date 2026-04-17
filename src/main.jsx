import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Amplify } from "aws-amplify";
import awsconfig from "./aws-exports";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// Configure Amplify with your AWS resources
Amplify.configure(awsconfig);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, // ❗ avoids retry confusion
      refetchOnWindowFocus: false, // ❗ predictable behavior
    },
  },
});

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>,
  // </StrictMode>
);
