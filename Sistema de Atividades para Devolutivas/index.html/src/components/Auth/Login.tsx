import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button, Input, Label } from "../ui";
import { store } from "../../store";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const users = store.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      store.setCurrentUser(user);
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } else {
      setError("E-mail ou senha incorretos.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f8] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <div className="text-center mb-8">
          <div className="inline-block bg-orange-100/80 px-3 py-1 rounded-full border border-orange-300 w-fit mb-4">
            <h1 className="text-2xl font-extrabold text-[#0a2342] leading-none uppercase">Raio-X</h1>
          </div>
          <h2 className="text-xl font-bold text-[#0a2342] uppercase text-center">Do Impacto Tributário</h2>
          <p className="text-slate-500 mt-2">Acesse sua conta</p>
        </div>

        {error && <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Label className="mt-0">E-mail</Label>
            <Input type="email" required value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <Label className="mt-0">Senha</Label>
            <Input type="password" required value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <Button type="submit" className="w-full">Entrar</Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-slate-500">Ainda não tem conta? </span>
          <Link to="/register" className="text-emerald-600 font-medium hover:underline">Criar conta</Link>
        </div>
      </div>
    </div>
  );
}
