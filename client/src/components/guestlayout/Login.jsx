import { useState } from "react";
import { SignIn } from "@clerk/react";
import { Link } from "react-router-dom";

import { Card, CardContent } from "../ui/card";
import YouTubeLogo from "../auth/YouTubeLogo";

function Login() {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <main className="min-h-screen bg-background px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center justify-center">
        <Card className="w-full border-border shadow-sm">
          <CardContent className="p-8 sm:p-10">
            <div className="mb-8 flex justify-center">
              <YouTubeLogo />
            </div>

            <div className="mb-8 text-center">
              <h1 className="text-2xl font-normal tracking-tight">Sign in</h1>

              <p className="mt-2 text-sm text-muted-foreground">
                to continue to YouTube
              </p>
            </div>

            <SignIn
              routing="path"
              path="/login"
              signUpUrl="/register"
              forceRedirectUrl="/auth/callback"
              appearance={{
                variables: {
                  colorPrimary: "#ff0000",
                  colorBackground: "transparent",
                  colorText: "hsl(var(--foreground))",
                  colorTextSecondary: "hsl(var(--muted-foreground))",
                  colorInputBackground: "transparent",
                  colorInputText: "hsl(var(--foreground))",
                  colorBorder: "hsl(var(--border))",
                  borderRadius: "0.375rem",
                },

                elements: {
                  rootBox: "w-full",
                  cardBox: "w-full",
                  card: "w-full border-0 bg-transparent p-0 shadow-none",

                  headerTitle: "hidden",
                  headerSubtitle: "hidden",

                  socialButtonsBlockButton:
                    "h-11 border border-border bg-background text-foreground shadow-none hover:bg-muted",

                  socialButtonsBlockButtonText: "font-medium text-sm",

                  dividerLine: "bg-border",

                  dividerText: "text-muted-foreground text-xs",

                  formFieldLabel: "text-sm font-medium text-foreground",

                  formFieldInput:
                    "h-11 rounded-md border-border bg-background text-foreground shadow-none focus:border-red-500 focus:ring-red-500",

                  formButtonPrimary:
                    "h-11 rounded-md bg-red-600 text-sm font-semibold text-white shadow-none hover:bg-red-700",

                  footer: "hidden",

                  identityPreview: "border-border",

                  formFieldSuccessText: "text-green-600",

                  formFieldErrorText: "text-red-600",

                  alert: "border-red-200 bg-red-50 text-red-700",
                },
              }}
            />

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowHelp((value) => !value)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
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

            <div className="mt-7 text-center text-sm text-muted-foreground">
              Don't have a YouTube account?{" "}
              <Link
                to="/register"
                className="font-semibold text-red-600 hover:text-red-700"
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
