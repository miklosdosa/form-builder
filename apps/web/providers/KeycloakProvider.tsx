"use client";

import { useEffect, useState } from "react";
import { Alert } from "@mui/material";
import keycloak from "../lib/keycloak";
import { FullPageLoader } from "@repo/ui";

// Keycloak can be initialized only once, but effects run twice in strict mode
let initialization: Promise<boolean> | undefined;

const initKeycloak = () => {
  initialization ??= keycloak.init({
    onLoad: "login-required",
    checkLoginIframe: false,
  });
  return initialization;
};

export default function KeycloakProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    initKeycloak().then(
      () => setStatus("ready"),
      () => setStatus("error"),
    );
  }, []);

  if (status === "error") {
    return (
      <Alert severity="error">
        Login is not available. Check the Keycloak server, then reload the page.
      </Alert>
    );
  }

  if (status === "loading") return <FullPageLoader />;

  return <>{children}</>;
}
