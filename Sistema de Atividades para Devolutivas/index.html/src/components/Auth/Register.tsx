import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button, Input, Label } from "../ui";
import { store } from "../../store";
import { User } from "../../types";

export default function Register() {
  const [formData, setFormData] = useState({
    nomeEmpresa: "",
    nomeResponsavel: "",
    cnpj: "",
    telefone: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    const users = store.getUsers();
    if (users.some(u => u.email === formData.email)) {
      setError("Já existe uma conta com este e-mail.");
      return;
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      nomeEmpresa: formData.nomeEmpresa,
      nomeResponsavel: formData.nomeResponsavel,
      cnpj: formData.cnpj,
      telefone: formData.telefone,
      email: formData.email,
      password: formData.password,
      role: "company",
      createdAt: new Date().toISOString()
    };

    store.saveUser(newUser);
    store.setCurrentUser(newUser);
    navigate("/dashboard");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-[#f4f6f8] flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden p-8 sm:p-10">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-[#0a2342] uppercase text-center">Criar Conta</h2>
          <p className="text-slate-500 mt-2">Cadastre sua empresa para iniciar a atividade</p>
        </div>

        {error && <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div><Label className="mt-0">Nome da empresa</Label><Input required name="nomeEmpresa" value={formData.nomeEmpresa} onChange={handleChange} /></div>
          <div><Label className="mt-0">Nome do responsável</Label><Input required name="nomeResponsavel" value={formData.nomeResponsavel} onChange={handleChange} /></div>
          <div><Label className="mt-0">CNPJ</Label><Input required name="cnpj" value={formData.cnpj} onChange={handleChange} /></div>
          <div><Label className="mt-0">Telefone/WhatsApp</Label><Input type="tel" required name="telefone" value={formData.telefone} onChange={handleChange} /></div>
          <div><Label className="mt-0">E-mail</Label><Input type="email" required name="email" value={formData.email} onChange={handleChange} /></div>
          <div><Label className="mt-0">Senha</Label><Input type="password" required name="password" value={formData.password} onChange={handleChange} /></div>
          <div><Label className="mt-0">Confirmação de senha</Label><Input type="password" required name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} /></div>
          
          <Button type="submit" className="w-full mt-6">Cadastrar</Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-slate-500">Já tem uma conta? </span>
          <Link to="/" className="text-emerald-600 font-medium hover:underline">Fazer login</Link>
        </div>
      </div>
    </div>
  );
}
