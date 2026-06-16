import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useMemo } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";

import { AdminLayout } from "@/app/AdminLayout";
import { PlaceholderPage } from "@/routes/PlaceholderPage";
import { PublicHome } from "@/routes/PublicHome";

const queryClient = new QueryClient();

function createAppRouter() {
  return createBrowserRouter([
    {
      path: "/",
      element: <PublicHome />
    },
    {
      path: "/chat",
      element: (
        <PlaceholderPage
          eyebrow="Public channel"
          title="Website chat"
          description="Text messaging will be connected in WP-05 after the database and auth foundation are ready."
        />
      )
    },
    {
      path: "/voice",
      element: (
        <PlaceholderPage
          eyebrow="Voice channel"
          title="Website voice"
          description="Push-to-talk recording, hosted transcription, and text fallback arrive in the voice work package."
        />
      )
    },
    {
      path: "/login",
      element: (
        <PlaceholderPage
          eyebrow="Admin access"
          title="Sign in"
          description="Supabase authentication and protected route handling will be implemented in WP-04."
        />
      )
    },
    {
      path: "/demo",
      element: (
        <PlaceholderPage
          eyebrow="Demo"
          title="Demo entry"
          description="Seeded scenarios and reset controls will be added after the communication pipeline exists."
        />
      )
    },
    {
      path: "/admin",
      element: <AdminLayout />,
      children: [
        { index: true, element: <Navigate to="/admin/dashboard" replace /> },
        {
          path: "dashboard",
          element: (
            <PlaceholderPage
              eyebrow="Admin"
              inShell
              title="Dashboard"
              description="Operational metrics will connect to real Supabase data in a later work package."
            />
          )
        },
        {
          path: "inbox",
          element: (
            <PlaceholderPage
              eyebrow="Admin"
              inShell
              title="Unified inbox"
              description="Conversation persistence, realtime updates, and manual reply arrive in WP-05."
            />
          )
        },
        {
          path: "inbox/:conversationId",
          element: (
            <PlaceholderPage
              eyebrow="Admin"
              inShell
              title="Conversation detail"
              description="This route is reserved for the message timeline and customer context panel."
            />
          )
        },
        {
          path: "knowledge",
          element: (
            <PlaceholderPage
              eyebrow="Admin"
              inShell
              title="Knowledge"
              description="Approved business knowledge management will be built after core AI processing."
            />
          )
        },
        {
          path: "channels",
          element: (
            <PlaceholderPage
              eyebrow="Admin"
              inShell
              title="Channels"
              description="Telegram, Meta, and simulator status controls will be added after the inbox pipeline."
            />
          )
        },
        {
          path: "simulator",
          element: (
            <PlaceholderPage
              eyebrow="Admin"
              inShell
              title="Simulator"
              description="Simulator events must use the same normalized channel pipeline as live messages."
            />
          )
        },
        {
          path: "notifications",
          element: (
            <PlaceholderPage
              eyebrow="Admin"
              inShell
              title="Notifications"
              description="Human attention, provider failure, and delivery alerts will appear here."
            />
          )
        },
        {
          path: "settings",
          element: (
            <PlaceholderPage
              eyebrow="Admin"
              inShell
              title="Settings"
              description="Business settings and safe channel configuration indicators will be added later."
            />
          )
        }
      ]
    },
    {
      path: "*",
      element: (
        <PlaceholderPage
          eyebrow="Not found"
          title="This page is not available"
          description="Check the URL or return to the public home page."
        />
      )
    }
  ]);
}

export function App() {
  const router = useMemo(() => createAppRouter(), []);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
