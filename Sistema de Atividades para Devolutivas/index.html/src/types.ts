export interface User {
  id: string;
  nomeEmpresa: string;
  nomeResponsavel: string;
  cnpj: string;
  telefone: string;
  email: string;
  password?: string;
  role: "admin" | "company";
  createdAt: string;
}

export interface Etapa1 {
  regime: string;
  cliente: string;
  produtoPrincipal: string;
  faturamento: string;
  vendeMais: string;
  entenderMelhor: string;
}

export interface Etapa2 {
  custoMedio: string;
  precoVenda: string;
  despesas: string;
  lucroHoje: string;
  seAumento: string;
  capacidadeCalcular: string;
}

export interface Etapa3 {
  compraDe: string;
  fornecedorEmiteNota: string;
  geraCredito: string;
  consideraTributosFornecedor: string;
  compraMesmos: string;
  comparaFornecedor: string;
}

export interface Etapa4 {
  impactoMargem: string;
  dificuldadeGestao: string;
  fatoresExternos: string;
  dificuldadePrecificar: string;
  entendimentoCustos: string;
  mudancaMelhorar: string;
}

export interface Etapa5 {
  sabeNCM: string;
  possuiClassTrib: string;
  comparouTabela: string;
}

export interface Etapa6 {
  sabeImpostoMensal: string;
  valorMedioImposto: string;
  representaFaturamento: string;
  consideraValor: string;
}

export interface SubmissionData {
  id: string;
  userId: string;
  createdAt: string;
  status: "Respondido" | "Em análise" | "PDF gerado" | "Enviado";
  etapa1: Etapa1;
  etapa2: Etapa2;
  etapa3: Etapa3;
  etapa4: Etapa4;
  etapa5: Etapa5;
  etapa6: Etapa6;
}
