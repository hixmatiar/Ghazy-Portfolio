import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router";
import { router } from "@/routes/router";
import { TooltipProvider } from "@/components/ui/tooltip";

function App() {
  return (
    <TooltipProvider>
      <RouterProvider router={router} />
      <Toaster
        toastOptions={{
          className: "",
          style: {
            paddingInline: "32px",
            paddingBlock: "12px",
            display: "flex",
            gap: "16px",
            borderRadius: "64px",
            fontSize: "16px",
          },
        }}
      />
      <Analytics />
    </TooltipProvider>
  );
}

export default App;
