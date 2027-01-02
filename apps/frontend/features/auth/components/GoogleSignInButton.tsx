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

// Ensure google.accounts.id.initialize() runs only once per page load
let gsiInitialized = false;
let activeCredentialHandler: ((response: GoogleCredentialResponse) => void) | null = null;

export default function GoogleSignInButton({
  mode = "signin",
  useStoredRole = false,
}: GoogleSignInButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastWidthRef = useRef<number>(0);
  const { resolvedTheme } = useTheme();
  const { mutateAsync: loginWithGoogle } = useGoogleLogin();
  const mutateRef = useRef(loginWithGoogle);

  useEffect(() => {
    mutateRef.current = loginWithGoogle;
  }, [loginWithGoogle]);

  useEffect(() => {
    activeCredentialHandler = async (response) => {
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
        await redirectToDashboard(res.data?.role ?? role);
      } catch (err: unknown) {
        showApiError(err);
      }
    };
  }, [useStoredRole]);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !containerRef.current) return;
    const container = containerRef.current;

    const render = (force = false) => {
      if (!window.google?.accounts?.id) return;

      if (!gsiInitialized) {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => {
            activeCredentialHandler?.(response);
          },
        });
        gsiInitialized = true;
      }

      const measured = Math.floor(container.getBoundingClientRect().width);
      const width = Math.min(Math.max(measured || 240, 200), 400);
      if (!force && width === lastWidthRef.current && container.childElementCount > 0) {
        return;
      }
      lastWidthRef.current = width;

      container.innerHTML = "";
      window.google.accounts.id.renderButton(container, {
        theme: resolvedTheme === "dark" ? "filled_black" : "outline",
        size: "large",
        text: mode === "signup" ? "signup_with" : "continue_with",
        shape: "pill",
        width,
      });
    };

    const observer = new ResizeObserver(() => {
      render(false);
    });
    observer.observe(container);

    if (window.google?.accounts?.id) {
      render(true);
      return () => observer.disconnect();
    }

    let script = document.querySelector<HTMLScriptElement>(`script[src="${GSI_SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = GSI_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const onLoad = () => render(true);
    script.addEventListener("load", onLoad);
    return () => {
      observer.disconnect();
      script?.removeEventListener("load", onLoad);
    };
  }, [mode, resolvedTheme]);

  if (!GOOGLE_CLIENT_ID) {
    return null;
  }

  return (
    <div className="w-full max-w-full space-y-3 overflow-hidden">
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        <span>or</span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <div className="flex w-full justify-center">
        <div
          ref={containerRef}
          style={{ colorScheme: "light" }}
          className="inline-flex h-10 max-w-full items-center justify-center overflow-hidden rounded-full"
        />
      </div>
    </div>
  );
}
