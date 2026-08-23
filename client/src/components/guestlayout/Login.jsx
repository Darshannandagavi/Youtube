import { useEffect, useState } from "react";
import { SignIn } from "@clerk/react";
import { Link } from "react-router-dom";

import { Card, CardContent } from "../ui/card";
import YouTubeLogo from "../auth/YouTubeLogo";

function Login() {
  const [showHelp, setShowHelp] = useState(false);

  const [isDark, setIsDark] = useState(() => {
    return document.documentElement.classList.contains("dark");
  });

  /*
   * Keep Clerk synchronized with the application's theme.
   */
  useEffect(() => {
    const root = document.documentElement;

    const updateTheme = () => {
      setIsDark(root.classList.contains("dark"));
    };

    updateTheme();

    const observer = new MutationObserver(updateTheme);

    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  /*
   * Explicit colors are used here because Clerk renders
   * its own internal UI and should not depend on Tailwind
   * resolving our CSS variables.
   */

  const colors = isDark
    ? {
        background: "#0f0f0f",
        foreground: "#ffffff",
        mutedForeground: "#aaaaaa",
        border: "#3f3f3f",
        input: "#0f0f0f",
        muted: "#272727",
      }
    : {
        background: "#ffffff",
        foreground: "#0f0f0f",
        mutedForeground: "#606060",
        border: "#e5e5e5",
        input: "#ffffff",
        muted: "#f2f2f2",
      };

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center justify-center">
        <Card className="w-full border-border bg-card shadow-sm">
          <CardContent className="p-8 sm:p-10">
            {/* =====================================================
                YOUTUBE LOGO
            ====================================================== */}

            <div className="mb-8 flex justify-center">
              <YouTubeLogo />
            </div>

            {/* =====================================================
                HEADER
            ====================================================== */}

            <div className="mb-8 text-center">
              <h1 className="text-2xl font-normal tracking-tight text-foreground">
                Sign in
              </h1>

              <p className="mt-2 text-sm text-muted-foreground">
                to continue to YouTube
              </p>
            </div>

            {/* =====================================================
                CLERK SIGN IN
            ====================================================== */}

            <SignIn
              routing="path"
              path="/login"
              signUpUrl="/register"
              forceRedirectUrl="/auth/callback"
              appearance={{
                variables: {
                  /* Primary YouTube red */
                  colorPrimary: "#ff0000",

                  /* Main Clerk background */
                  colorBackground: colors.background,

                  /* Main text */
                  colorText: colors.foreground,

                  /* Secondary text */
                  colorTextSecondary: colors.mutedForeground,

                  /* Inputs */
                  colorInputBackground: colors.input,
                  colorInputText: colors.foreground,

                  /* Borders */
                  colorBorder: colors.border,

                  /* Radius */
                  borderRadius: "0.375rem",
                },

                elements: {
                  /* =================================================
                     ROOT
                  ================================================== */

                  rootBox: "w-full",

                  cardBox: "w-full",

                  card: `
                    w-full
                    border-0
                    bg-transparent
                    p-0
                    shadow-none
                  `,

                  /* =================================================
                     CLERK HEADER
                  ================================================== */

                  headerTitle: "hidden",

                  headerSubtitle: "hidden",

                  /* =================================================
                     SOCIAL LOGIN
                  ================================================== */

                  socialButtonsBlockButton: `
                    h-11
                    w-full
                    border
                    shadow-none
                    transition-colors
                  `,

                  socialButtonsBlockButtonText: `
                    text-sm
                    font-medium
                  `,

                  /* =================================================
                     DIVIDER
                  ================================================== */

                  dividerLine: "bg-border",

                  dividerText: `
                    text-xs
                    text-muted-foreground
                  `,

                  /* =================================================
                     FORM LABEL
                  ================================================== */

                  formFieldLabel: `
                    text-sm
                    font-medium
                  `,

                  /* =================================================
                     INPUT
                  ================================================== */

                  formFieldInput: `
                    h-11
                    rounded-md
                    border
                    shadow-none
                    transition-colors
                    focus:border-red-500
                    focus:ring-1
                    focus:ring-red-500
                  `,

                  formFieldInputShowPasswordButton: `
                    text-muted-foreground
                    hover:text-foreground
                  `,

                  /* =================================================
                     CONTINUE / PRIMARY BUTTON
                  ================================================== */

                  formButtonPrimary: `
                    h-11
                    rounded-md
                    bg-red-600
                    text-sm
                    font-semibold
                    text-white
                    shadow-none
                    hover:bg-red-700
                    focus:ring-2
                    focus:ring-red-500
                    focus:ring-offset-2
                  `,

                  /* =================================================
                     HIDE CLERK FOOTER
                  ================================================== */

                  footer: "hidden",

                  /* =================================================
                     IDENTITY PREVIEW
                  ================================================== */

                  identityPreview: `
                    border
                    bg-transparent
                  `,

                  identityPreviewText: `
                    font-medium
                  `,

                  identityPreviewEditButton: `
                    text-red-500
                    hover:text-red-400
                  `,

                  /* =================================================
                     SUCCESS / ERROR
                  ================================================== */

                  formFieldSuccessText: "text-green-500",

                  formFieldErrorText: "text-red-500",

                  alert: `
                    border-red-500/30
                    bg-red-500/10
                    text-red-500
                  `,

                  /* =================================================
                     LINKS
                  ================================================== */

                  formFieldAction: `
                    text-red-500
                    hover:text-red-400
                  `,

                  footerActionLink: `
                    text-red-500
                    hover:text-red-400
                  `,

                  /* =================================================
                     OTP
                  ================================================== */

                  otpCodeFieldInput: `
                    border
                    bg-transparent
                  `,

                  otpCodeFieldInputBox: `
                    border
                    bg-transparent
                  `,

                  /* =================================================
                     LOADING
                  ================================================== */

                  spinner: "text-red-500",
                },
              }}
            />

            {/* =====================================================
                HELP
            ====================================================== */}

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowHelp((value) => !value)}
                className="
                  text-sm
                  font-medium
                  text-muted-foreground
                  transition-colors
                  hover:text-foreground
                "
              >
                Need help?
              </button>

              {showHelp && (
                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  Use the email address associated with your YouTube account. If
                  you continue with Google, make sure you select the correct
                  Google account.
                </p>
              )}
            </div>

            {/* =====================================================
                REGISTER
            ====================================================== */}

            <div className="mt-7 text-center text-sm text-muted-foreground">
              Don't have a YouTube account?{" "}
              <Link
                to="/register"
                className="
                  font-semibold
                  text-red-600
                  transition-colors
                  hover:text-red-500
                "
              >
                Create account
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default Login;
