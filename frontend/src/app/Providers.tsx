import React from "react";
import { BrowserRouter } from "react-router-dom";
import TheoremContextProvider from "./context/TheoremContext";
import UserContextProvider from "./context/UserContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ThemeContextProvider from "./context/ThemeContextProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient();
  return (
    <div>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <UserContextProvider>
            <TheoremContextProvider>
              <ThemeContextProvider>{children}</ThemeContextProvider>
            </TheoremContextProvider>
          </UserContextProvider>
        </QueryClientProvider>
      </BrowserRouter>
    </div>
  );
}
