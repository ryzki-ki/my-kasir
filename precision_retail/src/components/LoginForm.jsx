import { useState } from "react";
import { Icon } from "../components/Icon.jsx";

export default function LoginForm({ onLogin, error }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin) onLogin({ username, password });
  };

  return (
    <div className="relative z-10 w-full max-w-[440px]">
      <div className="login-card space-y-lg rounded-xl bg-surface-container-lowest p-xl">
        {/* Welcome Header */}
        <div className="space-y-base text-center">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Selamat Datang
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Silakan masuk ke akun POS Anda
          </p>
        </div>

        {/* Form */}
        <form className="space-y-md" onSubmit={handleSubmit}>
          {/* Username */}
          <div className="space-y-base">
            <label
              className="flex items-center gap-xs font-label-md text-label-md text-on-surface-variant"
              htmlFor="username"
            >
              <Icon name="account_circle" className="!text-[18px]" />
              Username atau Email
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username"
              className="h-touch-target w-full rounded-lg border-outline-variant bg-surface-container-low px-md font-body-md text-on-surface outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Password */}
          <div className="space-y-base">
            <div className="flex items-center justify-between">
              <label
                className="flex items-center gap-xs font-label-md text-label-md text-on-surface-variant"
                htmlFor="password"
              >
                <Icon name="lock" className="!text-[18px]" />
                Password
              </label>
              <a
                className="font-label-md text-label-md text-primary hover:underline"
                href="#"
              >
                Lupa Password?
              </a>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-touch-target w-full rounded-lg border-outline-variant bg-surface-container-low px-md font-body-md text-on-surface outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
              >
                <Icon name={showPassword ? "visibility_off" : "visibility"} />
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-lg bg-error-container px-md py-sm font-label-md text-label-md text-on-error-container">
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="flex h-touch-target w-full items-center justify-center gap-sm rounded-lg bg-primary font-headline-sm text-headline-sm text-on-primary shadow-md transition-all duration-150 hover:brightness-110 active:scale-95"
          >
            Masuk
            <Icon name="login" />
          </button>
        </form>

        {/* Divider */}
        <div className="relative py-base">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-outline-variant" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-surface-container-lowest px-md font-label-md text-on-surface-variant">
              Atau
            </span>
          </div>
        </div>

        {/* Support Link */}
        <div className="text-center">
          <a
            className="group flex items-center justify-center gap-xs font-label-md text-label-md text-on-surface-variant transition-colors hover:text-primary"
            href="#"
          >
            <Icon
              name="help_outline"
              className="group-hover:scale-110 !text-[18px] transition-transform"
            />
            Hubungi Support
          </a>
        </div>
      </div>

      {/* Version Tag */}
      <div className="mt-lg text-center">
        <p className="font-label-md text-label-md text-outline-variant">
          v2.4.0 Build 2023.11
        </p>
      </div>
    </div>
  );
}
