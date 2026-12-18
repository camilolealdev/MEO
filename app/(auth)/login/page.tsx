"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

function returnPath() {
  const raw = new URLSearchParams(window.location.search).get("callbackUrl");
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/dashboard";
  try {
    const target = new URL(raw, window.location.origin);
    if (target.origin !== window.location.origin) return "/dashboard";
    if (target.pathname === "/login" || target.pathname.startsWith("/api/")) return "/dashboard";
    return target.pathname + target.search + target.hash;
  } catch {
    return "/dashboard";
  }
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"password" | "magic">("password");

  async function handlePasswordSignIn(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (result?.error) {
        setError("Email o contraseña incorrectos.");
        return;
      }
      router.push(returnPath());
      router.refresh();
    } catch {
      setError("Error de conexión. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  async function handleMagicLinkSignIn(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await signIn("resend", { email, redirect: false, callbackUrl: returnPath() });
      if (result?.error) {
        setError("Error al enviar el enlace. Verifica tu email e intenta de nuevo.");
        return;
      }
      setSent(true);
    } catch {
      setError("Error de conexión. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
        <div className="text-4xl mb-4">✉️</div>
        <h2 className="font-display font-bold text-xl text-gray-900 mb-2">Revisa tu email</h2>
        <p className="text-gray-500 text-sm">Enviamos un enlace de acceso a <strong>{email}</strong></p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <h1 className="font-display font-bold text-2xl text-gray-900 mb-6">Bienvenido de vuelta</h1>

      <div className="flex gap-2 mb-6 bg-gray-50 p-1 rounded-xl">
        <button
          onClick={() => setTab("password")}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${tab === "password" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
        >
          Contraseña
        </button>
        <button
          onClick={() => setTab("magic")}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${tab === "magic" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
        >
          Magic Link
        </button>
      </div>

      <button
        onClick={() => signIn("google", { callbackUrl: returnPath() })}
        className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border-2 border-gray-200 font-medium text-gray-700 hover:border-gray-300 transition-all mb-6"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        Continuar con Google
      </button>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100" /></div>
        <div className="relative flex justify-center"><span className="px-4 bg-white text-xs text-gray-400">o con email</span></div>
      </div>

      {tab === "password" ? (
        <form onSubmit={handlePasswordSignIn} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@email.com" required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-violet-400" />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Contraseña</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-violet-400" />
          </div>
          {error && <p className="text-red-500 text-xs">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-meo text-white font-bold hover:opacity-90 disabled:opacity-50">
            {loading ? "Entrando..." : "Entrar con contraseña"}
          </button>
          <p className="text-center text-xs">
            <Link href="/forgot-password" className="text-violet-600 hover:underline">¿Olvidaste tu contraseña?</Link>
          </p>
        </form>
      ) : (
        <form onSubmit={handleMagicLinkSignIn} className="space-y-4">
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@email.com" required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-violet-400" />
          {error && <p className="text-red-500 text-xs">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-meo text-white font-bold hover:opacity-90 disabled:opacity-50">
            {loading ? "Enviando..." : "Enviar enlace mágico"}
          </button>
        </form>
      )}

      <p className="text-center text-sm text-gray-400 mt-6">
        ¿No tienes cuenta?{" "}
        <Link href="/register" className="text-violet-600 font-medium hover:underline">Regístrate gratis</Link>
      </p>
    </div>
  );
}
