"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { showApiError } from "@/common/utils/show-api-error";
import { RoleType } from "@/common/types/role.types";
import { useGoogleLogin } from "@/features/auth/hooks/useAuth";
import { redirectToDashboard } from "@/features/auth/utils/redirect";

type GoogleCredentialResponse = {
  credential?: string;
};

type GoogleIdentity = {
  accounts: {
    id: {
      initialize: (config: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
      }) => void;
      renderButton: (
        parent: HTMLElement,
        options: {
          theme?: "outline" | "filled_blue" | "filled_black";
          size?: "large" | "medium" | "small";
          text?: "signin_with" | "signup_with" | "continue_with" | "signin";
          shape?: "rectangular" | "pill" | "circle" | "square";
          width?: number;
        }
      ) => void;
    };
  };
};

declare global {
  interface Window {
    google?: GoogleIdentity;
  }
}

type GoogleSignInButtonProps = {
  mode?: "signin" | "signup";
  useStoredRole?: boolean;
};

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
const GSI_SCRIPT_SRC = "https://accounts.google.com/gsi/client";

export default function GoogleSignInButton({
  mode = "signin",
  useStoredRole = false,
}: GoogleSignInButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const { mutateAsync: loginWithGoogle } = useGoogleLogin();
  const mutateRef = useRef(loginWithGoogle);

  useEffect(() => {
    mutateRef.current = loginWithGoogle;
  }, [loginWithGoogle]);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !containerRef.current) return;

    const render = () => {
      if (!window.google?.accounts?.id || !containerRef.current) return;

      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          if (!response.credential) {
            toast.error("Google Sign-In failed. Please try again.");
            return;
          }
          try {
            let role: RoleType | undefined;
            if (useStoredRole) {
              const stored = sessionStorage.getItem("register_role");
              if (stored === RoleType.RECRUITER || stored === "RECRUITER") {
                role = RoleType.RECRUITER;
              } else if (stored === RoleType.JOB_SEEKER || stored === "JOB_SEEKER") {
                role = RoleType.JOB_SEEKER;
              }
            }
            const res = await mutateRef.current({ idToken: response.credential, role });
            toast.success(res.message ?? "Login Successful");
            await redirectToDashboard(role);
          } catch (err: unknown) {
            showApiError(err);
          }
        },
      });

      containerRef.current.innerHTML = "";
      window.google.accounts.id.renderButton(containerRef.current, {
        theme: resolvedTheme === "dark" ? "filled_black" : "outline",
        size: "large",
        text: mode === "signup" ? "signup_with" : "continue_with",
        shape: "pill",
        width: containerRef.current.clientWidth || 320,
      });
    };

    if (window.google?.accounts?.id) {
      render();
      return;
    }

    let script = document.querySelector<HTMLScriptElement>(`script[src="${GSI_SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = GSI_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    script.addEventListener("load", render);
    return () => {
      script?.removeEventListener("load", render);
    };
  }, [mode, resolvedTheme, useStoredRole]);

  if (!GOOGLE_CLIENT_ID) {
    return null;
  }

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        <span>or</span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <div ref={containerRef} className="flex min-h-10 w-full justify-center" />
    </div>
  );
}
