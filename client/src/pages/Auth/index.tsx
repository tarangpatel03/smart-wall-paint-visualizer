import { Navigate } from "react-router";

import { useAuthMode, useAuthRedirect } from "@/hooks";
import { AuthPanel, LoginForm, RegisterForm } from "./components";

const Auth = () => {
  const { mode, setMode } = useAuthMode();
  const redirectPath = useAuthRedirect();

  if (redirectPath) return <Navigate to={redirectPath} replace />;

  return (
    <div className="page-container grid gap-4 py-5 md:py-8 lg:grid-cols-2 lg:gap-6">
      <AuthPanel mode={mode} />
      <section className="flex items-center justify-center py-2 lg:px-6 lg:py-8">
        <div className="w-full max-w-[520px] lg:max-w-[460px]">
          {mode === "login" ? (
            <LoginForm
              key="login"
              onSwitchToRegister={() => setMode("register")}
            />
          ) : (
            <RegisterForm
              key="register"
              onSwitchToLogin={() => setMode("login")}
            />
          )}
        </div>
      </section>
    </div>
  );
};

export default Auth;
