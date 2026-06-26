import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    if (typeof window !== "undefined") {
      const hasAuth = window.localStorage.getItem("nova-aurora-auth");
      throw redirect({ to: hasAuth ? "/portal" : "/login" });
    }
    throw redirect({ to: "/login" });
  },
  component: () => null,
});
