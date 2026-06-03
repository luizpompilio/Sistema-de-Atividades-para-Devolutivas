import { useState, useEffect } from "react";
import { Button } from "../ui";
import { SubmissionData, User } from "../../types";
import { store } from "../../store";
import { useNavigate } from "react-router-dom";
import { cn } from "../../lib/utils";

const initialData: Partial<SubmissionData> = {
  etapa1: { regime: "", cliente: "", produtoPrincipal: "", faturamento: "", vendeMais: "", entenderMelhor: "" },
  etapa2: { custoMedio: "", precoVenda: "", despesas: "", lucroHoje: "", seAumento: "", capacidadeCalcular: "" },
  etapa3: { compraDe: "", fornecedorEmiteNota: "", geraCredito: "", consideraTributosFornecedor: "", compraMesmos: "", comparaFornecedor: "" },
  etapa4: { impactoMargem: "", dificuldadeGestao: "", fatoresExternos: "", dificuldadePrecificar: "", entendimentoCustos: "", mudancaMelhorar: "" },
  etapa5: { sabeNCM: "", possuiClassTrib: "", comparouTabela: "" },
  etapa6: { sabeImpostoMensal: "", valorMedioImposto: "", representaFaturamento: "", consideraValor: "" },
};

function Option({ label, selected, onClick, multi = false }: { label: string, selected: boolean, onClick: () => void, multi?: boolean }) {
  return (
    <div onClick={onClick} className="flex flex-row items-center cursor-pointer group mt-2 mb-1 w-full sm:w-auto">
      <span className="font-bold text-lg text-slate-800 whitespace-nowrap min-w-[50px]">( <span className={cn("invisible group-hover:visible", selected && "visible! text-black")}>X</span> )</span>
      <span className="text-lg text-slate-800 group-hover:text-black">{label}</span>
    </div>
  );
}

function PageContainer({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className="w-full max-w-[794px] mx-auto bg-[#f4f6f8] min-h-[1100px] shadow-md border border-slate-200 relative mb-20">
      <div className={cn("px-6 sm:px-16 py-12 sm:py-20 flex flex-col h-full", className)}>
        {children}
      </div>
    </div>
  );
}

export default function EntrepreneurForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Partial<SubmissionData>>(initialData);
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = store.getCurrentUser();
    if (!currentUser || currentUser.role !== "company") {
      navigate("/");
      return;
    }
    setUser(currentUser);
  }, [navigate]);

  const handleNext = () => setStep(s => Math.min(6, s + 1));
  const handlePrev = () => setStep(s => Math.max(1, s - 1));
  
  const updateData = (section: keyof SubmissionData, field: string, value: string) => {
    setData((prev: any) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleSubmit = () => {
    if (!user) return;
    const finalData: SubmissionData = {
      ...data as any,
      id: crypto.randomUUID(),
      userId: user.id,
      createdAt: new Date().toISOString(),
      status: "Respondido"
    };
    store.saveSubmission(finalData);
    setStep(7); // Success
  };

  const renderInputField = (section: keyof SubmissionData, field: string, prefix = "") => (
    <div className="bg-white rounded-3xl min-h-[48px] px-4 py-3 mt-4 text-lg text-slate-800 shadow-sm border border-slate-100 flex items-center">
      {prefix && <span className="mr-2 font-bold select-none">{prefix}</span>}
      <input 
        value={(data as any)[section][field]}
        onChange={e => updateData(section, field, e.target.value)}
        className="bg-transparent border-none outline-none flex-1 w-full"
      />
    </div>
  );

  const renderLineField = (section: keyof SubmissionData, field: string, prefix = "") => (
    <div className="flex items-end text-xl font-bold text-[#0a2342] mt-4 mb-4">
      {prefix && <span className="mr-2">{prefix}</span>}
      <input 
        value={(data as any)[section][field]}
        onChange={e => updateData(section, field, e.target.value)}
        className="border-b-2 border-[#0a2342] w-64 pb-1 ml-1 font-normal text-lg bg-transparent outline-none"
      />
    </div>
  );

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-900 pb-24 pt-8 px-4">
      
      {/* STEPS */}
      {step === 1 && (
        <PageContainer>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Atividade</h2>
            <h1 className="text-4xl font-extrabold text-[#0a2342] mt-1 mb-4 leading-tight uppercase">PERFIL TRIBUTÁRIO DO NEGÓCIO</h1>
            <p className="text-lg text-slate-700 leading-snug">Para entender como a Reforma Tributária pode impactar seu negócio, primeiro precisamos conhecer sua estrutura atual.</p>
            <p className="text-lg text-slate-700 mt-4 leading-snug">Responda com base na realidade da sua empresa hoje.</p>
          </div>
          
          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
            <p className="text-xl font-bold text-[#0a2342]">1. Seu regime atual:</p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
              <Option label="MEI" selected={data.etapa1!.regime === "MEI"} onClick={() => updateData("etapa1", "regime", "MEI")} />
              <Option label="Simples Nacional" selected={data.etapa1!.regime === "Simples Nacional"} onClick={() => updateData("etapa1", "regime", "Simples Nacional")} />
              <Option label="Lucro Presumido" selected={data.etapa1!.regime === "Lucro Presumido"} onClick={() => updateData("etapa1", "regime", "Lucro Presumido")} />
              <Option label="Não sei" selected={data.etapa1!.regime === "Não sei"} onClick={() => updateData("etapa1", "regime", "Não sei")} />
            </div>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">2. Seu cliente principal é:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Consumidor final" selected={data.etapa1!.cliente === "Consumidor final"} onClick={() => updateData("etapa1", "cliente", "Consumidor final")} />
               <Option label="Outras empresas" selected={data.etapa1!.cliente === "Outras empresas"} onClick={() => updateData("etapa1", "cliente", "Outras empresas")} />
               <Option label="Ambos" selected={data.etapa1!.cliente === "Ambos"} onClick={() => updateData("etapa1", "cliente", "Ambos")} />
             </div>
             <p className="text-[17px] text-slate-600 mt-2">Essa informação mostra como seu negócio se posiciona hoje no sistema tributário.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">3. Qual é o seu principal produto?</p>
             {renderInputField("etapa1", "produtoPrincipal")}
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">4. Seu faturamento médio mensal aproximado é:</p>
             <div className="flex flex-col mb-1">
               <Option label="Até R$ 5 mil" selected={data.etapa1!.faturamento === "Até R$ 5 mil"} onClick={() => updateData("etapa1", "faturamento", "Até R$ 5 mil")} />
               <Option label="R$ 5 mil – R$ 20 mil" selected={data.etapa1!.faturamento === "R$ 5 mil – R$ 20 mil"} onClick={() => updateData("etapa1", "faturamento", "R$ 5 mil – R$ 20 mil")} />
               <Option label="R$ 20 mil – R$ 50 mil" selected={data.etapa1!.faturamento === "R$ 20 mil – R$ 50 mil"} onClick={() => updateData("etapa1", "faturamento", "R$ 20 mil – R$ 50 mil")} />
               <Option label="Acima de R$ 50 mil" selected={data.etapa1!.faturamento === "Acima de R$ 50 mil"} onClick={() => updateData("etapa1", "faturamento", "Acima de R$ 50 mil")} />
             </div>
             <p className="text-[17px] text-slate-600 mt-2">O faturamento ajuda a entender o porte e o nível de estrutura do negócio.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">5. Seu negócio vende mais:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Produto próprio" selected={data.etapa1!.vendeMais === "Produto próprio"} onClick={() => updateData("etapa1", "vendeMais", "Produto próprio")} />
               <Option label="Produto de terceiros para revenda" selected={data.etapa1!.vendeMais === "Produto de terceiros para revenda"} onClick={() => updateData("etapa1", "vendeMais", "Produto de terceiros para revenda")} />
               <Option label="Ambos" selected={data.etapa1!.vendeMais === "Ambos"} onClick={() => updateData("etapa1", "vendeMais", "Ambos")} />
             </div>
             <p className="text-[17px] text-slate-600 mt-2">O tipo de produto vendido muda a forma como os impostos impactam sua margem.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5">
             <p className="text-xl font-bold text-[#0a2342]">6. O que você mais gostaria de entender melhor sobre impostos no seu negócio?</p>
             {renderInputField("etapa1", "entenderMelhor")}
          </div>
        </PageContainer>
      )}

      {step === 2 && (
        <PageContainer>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Atividade</h2>
            <h1 className="text-4xl font-extrabold text-[#0a2342] mt-1 mb-4 leading-tight uppercase">NÍVEL DE CONSCIÊNCIA FINANCEIRA E TRIBUTÁRIA</h1>
            <p className="text-lg text-slate-700 leading-snug">Agora vamos simular como mudanças tributárias podem afetar seu resultado.</p>
            <p className="text-lg text-slate-700 mt-4 leading-snug">Responda com base no seu principal produto.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">1. Qual é o custo médio do seu produto?</p>
             {renderLineField("etapa2", "custoMedio", "R$")}
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">2. Qual é o preço de venda?</p>
             {renderLineField("etapa2", "precoVenda", "R$")}
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">3. Despesas (fixas + variáveis rateadas por produto):</p>
             {renderLineField("etapa2", "despesas", "R$")}
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">4. Seu lucro hoje é:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Claro e calculado" selected={data.etapa2!.lucroHoje === "Claro e calculado"} onClick={() => updateData("etapa2", "lucroHoje", "Claro e calculado")} />
               <Option label="Aproximado" selected={data.etapa2!.lucroHoje === "Aproximado"} onClick={() => updateData("etapa2", "lucroHoje", "Aproximado")} />
               <Option label="Não sei" selected={data.etapa2!.lucroHoje === "Não sei"} onClick={() => updateData("etapa2", "lucroHoje", "Não sei")} />
             </div>
             <p className="text-[17px] text-slate-600 mt-2">Essa informação mostra seu nível de controle sobre o resultado.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">5. Se houver aumento de custos ou impostos, você:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Ajusta o preço" selected={data.etapa2!.seAumento === "Ajusta o preço"} onClick={() => updateData("etapa2", "seAumento", "Ajusta o preço")} />
               <Option label="Reduz a margem" selected={data.etapa2!.seAumento === "Reduz a margem"} onClick={() => updateData("etapa2", "seAumento", "Reduz a margem")} />
               <Option label="Não sabe o impacto" selected={data.etapa2!.seAumento === "Não sabe o impacto"} onClick={() => updateData("etapa2", "seAumento", "Não sabe o impacto")} />
             </div>
             <p className="text-[17px] text-slate-600 mt-2">Entender isso mostra se você domina a lógica financeira do seu negócio.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5">
             <p className="text-xl font-bold text-[#0a2342]">6. Se o custo do produto aumentar, você consegue calcular o novo preço?</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sim" selected={data.etapa2!.capacidadeCalcular === "Sim"} onClick={() => updateData("etapa2", "capacidadeCalcular", "Sim")} />
               <Option label="Mais ou menos" selected={data.etapa2!.capacidadeCalcular === "Mais ou menos"} onClick={() => updateData("etapa2", "capacidadeCalcular", "Mais ou menos")} />
               <Option label="Não" selected={data.etapa2!.capacidadeCalcular === "Não"} onClick={() => updateData("etapa2", "capacidadeCalcular", "Não")} />
             </div>
             <p className="text-[17px] text-slate-600 mt-2">Isso indica sua capacidade de adaptação ao novo cenário.</p>
          </div>
        </PageContainer>
      )}

      {step === 3 && (
        <PageContainer>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Atividade</h2>
            <h1 className="text-4xl font-extrabold text-[#0a2342] mt-1 mb-4 leading-tight uppercase">CADEIA DE FORNECIMENTO</h1>
            <p className="text-lg text-slate-700 leading-snug">Agora vamos entender como sua cadeia de compra pode impactar seu negócio.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8 text-[17px]">
             <p className="text-xl font-bold text-[#0a2342]">1. Você compra principalmente de:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="MEI" selected={data.etapa3!.compraDe === "MEI"} onClick={() => updateData("etapa3", "compraDe", "MEI")} />
               <Option label="Empresas do Simples" selected={data.etapa3!.compraDe === "Empresas do Simples"} onClick={() => updateData("etapa3", "compraDe", "Empresas do Simples")} />
               <Option label="Indústria / fornecedores maiores" selected={data.etapa3!.compraDe === "Indústria / fornecedores maiores"} onClick={() => updateData("etapa3", "compraDe", "Indústria / fornecedores maiores")} />
             </div>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">2. Seu fornecedor emite nota com imposto destacado?</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sim" selected={data.etapa3!.fornecedorEmiteNota === "Sim"} onClick={() => updateData("etapa3", "fornecedorEmiteNota", "Sim")} />
               <Option label="Não" selected={data.etapa3!.fornecedorEmiteNota === "Não"} onClick={() => updateData("etapa3", "fornecedorEmiteNota", "Não")} />
               <Option label="Não sei" selected={data.etapa3!.fornecedorEmiteNota === "Não sei"} onClick={() => updateData("etapa3", "fornecedorEmiteNota", "Não sei")} />
             </div>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">3. Você sabe se essa compra gera crédito tributário?</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sim" selected={data.etapa3!.geraCredito === "Sim"} onClick={() => updateData("etapa3", "geraCredito", "Sim")} />
               <Option label="Não" selected={data.etapa3!.geraCredito === "Não"} onClick={() => updateData("etapa3", "geraCredito", "Não")} />
               <Option label="Não sei" selected={data.etapa3!.geraCredito === "Não sei"} onClick={() => updateData("etapa3", "geraCredito", "Não sei")} />
             </div>
             <p className="text-[17px] text-slate-600 mt-2">Quem te fornece pode impactar diretamente seus custos e sua competitividade.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">4. Você considera aspectos tributários ao escolher fornecedores:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sim" selected={data.etapa3!.consideraTributosFornecedor === "Sim"} onClick={() => updateData("etapa3", "consideraTributosFornecedor", "Sim")} />
               <Option label="Não" selected={data.etapa3!.consideraTributosFornecedor === "Não"} onClick={() => updateData("etapa3", "consideraTributosFornecedor", "Não")} />
               <Option label="Não sabe" selected={data.etapa3!.consideraTributosFornecedor === "Não sabe"} onClick={() => updateData("etapa3", "consideraTributosFornecedor", "Não sabe")} />
             </div>
             <p className="text-[17px] text-slate-600 mt-2">Essa etapa identifica como sua cadeia de compra pode influenciar custos e margem.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">5. Você costuma comprar sempre dos mesmos fornecedores:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sim" selected={data.etapa3!.compraMesmos === "Sim"} onClick={() => updateData("etapa3", "compraMesmos", "Sim")} />
               <Option label="Não" selected={data.etapa3!.compraMesmos === "Não"} onClick={() => updateData("etapa3", "compraMesmos", "Não")} />
               <Option label="Não sei" selected={data.etapa3!.compraMesmos === "Não sei"} onClick={() => updateData("etapa3", "compraMesmos", "Não sei")} />
             </div>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5">
             <p className="text-xl font-bold text-[#0a2342]">6. Você compara mais de uma opção de fornecedor antes de comprar:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sempre" selected={data.etapa3!.comparaFornecedor === "Sempre"} onClick={() => updateData("etapa3", "comparaFornecedor", "Sempre")} />
               <Option label="Às vezes" selected={data.etapa3!.comparaFornecedor === "Às vezes"} onClick={() => updateData("etapa3", "comparaFornecedor", "Às vezes")} />
               <Option label="Raramente" selected={data.etapa3!.comparaFornecedor === "Raramente"} onClick={() => updateData("etapa3", "comparaFornecedor", "Raramente")} />
               <Option label="Nunca" selected={data.etapa3!.comparaFornecedor === "Nunca"} onClick={() => updateData("etapa3", "comparaFornecedor", "Nunca")} />
             </div>
          </div>
        </PageContainer>
      )}

      {step === 4 && (
        <PageContainer>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Atividade</h2>
            <h1 className="text-4xl font-extrabold text-[#0a2342] mt-1 mb-4 leading-tight uppercase">PERCEPÇÃO DE IMPACTO</h1>
            <p className="text-lg text-slate-700 leading-snug">Agora queremos entender sua percepção sobre fatores que impactam o negócio.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">1. Hoje, o que mais impacta sua margem:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Custo do produto" selected={data.etapa4!.impactoMargem === "Custo do produto"} onClick={() => updateData("etapa4", "impactoMargem", "Custo do produto")} />
               <Option label="Despesas" selected={data.etapa4!.impactoMargem === "Despesas"} onClick={() => updateData("etapa4", "impactoMargem", "Despesas")} />
               <Option label="Impostos" selected={data.etapa4!.impactoMargem === "Impostos"} onClick={() => updateData("etapa4", "impactoMargem", "Impostos")} />
               <Option label="Não sabe identificar" selected={data.etapa4!.impactoMargem === "Não sabe identificar"} onClick={() => updateData("etapa4", "impactoMargem", "Não sabe identificar")} />
             </div>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">2. Qual é hoje sua maior dificuldade na gestão do negócio?</p>
             <p className="text-[17px] text-slate-600 mt-1">(exemplo: Controle financeiro / Organizar despesas / Falta de planejamento.)</p>
             {renderInputField("etapa4", "dificuldadeGestao")}
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">3. Você acredita que fatores externos podem impactar seu resultado?</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sim" selected={data.etapa4!.fatoresExternos === "Sim"} onClick={() => updateData("etapa4", "fatoresExternos", "Sim")} />
               <Option label="Não" selected={data.etapa4!.fatoresExternos === "Não"} onClick={() => updateData("etapa4", "fatoresExternos", "Não")} />
               <Option label="Não sei" selected={data.etapa4!.fatoresExternos === "Não sei"} onClick={() => updateData("etapa4", "fatoresExternos", "Não sei")} />
             </div>
             <p className="text-[17px] text-slate-600 mt-2">Empresas que geram crédito costumam ser mais atrativas dentro da cadeia de negócios.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">4. Qual é hoje a maior dificuldade para precificar corretamente?</p>
             <p className="text-[17px] text-slate-600 mt-1">(exemplo: Não sei calcular margem / Concorrência barata / Falta de controle de custos / Medo de perder cliente.)</p>
             {renderInputField("etapa4", "dificuldadePrecificar")}
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">5. Seu nível de entendimento sobre custos e impostos hoje é:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Claro" selected={data.etapa4!.entendimentoCustos === "Claro"} onClick={() => updateData("etapa4", "entendimentoCustos", "Claro")} />
               <Option label="Parcial" selected={data.etapa4!.entendimentoCustos === "Parcial"} onClick={() => updateData("etapa4", "entendimentoCustos", "Parcial")} />
               <Option label="Baixo" selected={data.etapa4!.entendimentoCustos === "Baixo"} onClick={() => updateData("etapa4", "entendimentoCustos", "Baixo")} />
             </div>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5">
             <p className="text-xl font-bold text-[#0a2342]">6. Qual mudança você acredita que poderia melhorar o resultado do seu negócio hoje?</p>
             <p className="text-[17px] text-slate-600 mt-1">(exemplo: Aumentar preço / Reduzir custos / Melhorar controle.)</p>
             {renderInputField("etapa4", "mudancaMelhorar")}
          </div>
        </PageContainer>
      )}

      {step === 5 && (
        <PageContainer>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Atividade</h2>
            <h1 className="text-4xl font-extrabold text-[#0a2342] mt-1 mb-4 leading-tight uppercase">CLASSIFICAÇÃO FISCAL DO PRODUTO</h1>
            <p className="text-lg text-slate-700 leading-snug">Agora vamos entender como seu produto está classificado.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">1. Você sabe qual é o NCM do seu principal produto:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sim" selected={data.etapa5!.sabeNCM === "Sim"} onClick={() => updateData("etapa5", "sabeNCM", "Sim")} />
               <Option label="Não" selected={data.etapa5!.sabeNCM === "Não"} onClick={() => updateData("etapa5", "sabeNCM", "Não")} />
               <Option label="Não tenho certeza" selected={data.etapa5!.sabeNCM === "Não tenho certeza"} onClick={() => updateData("etapa5", "sabeNCM", "Não tenho certeza")} />
             </div>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">2. Você sabe se o produto possui classificação tributária específica (ex: cClassTrib ou equivalente):</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sim" selected={data.etapa5!.possuiClassTrib === "Sim"} onClick={() => updateData("etapa5", "possuiClassTrib", "Sim")} />
               <Option label="Não" selected={data.etapa5!.possuiClassTrib === "Não"} onClick={() => updateData("etapa5", "possuiClassTrib", "Não")} />
               <Option label="Não sei" selected={data.etapa5!.possuiClassTrib === "Não sei"} onClick={() => updateData("etapa5", "possuiClassTrib", "Não sei")} />
             </div>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-16">
             <p className="text-xl font-bold text-[#0a2342]">3. Você já comparou seu produto com outras classificações possíveis na tabela:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sim" selected={data.etapa5!.comparouTabela === "Sim"} onClick={() => updateData("etapa5", "comparouTabela", "Sim")} />
               <Option label="Não" selected={data.etapa5!.comparouTabela === "Não"} onClick={() => updateData("etapa5", "comparouTabela", "Não")} />
               <Option label="Não sei como fazer" selected={data.etapa5!.comparouTabela === "Não sei como fazer"} onClick={() => updateData("etapa5", "comparouTabela", "Não sei como fazer")} />
             </div>
          </div>

          {/* Etapa 6 no mesmo Card seguindo o doc original */}
          <div className="mb-8">
            <h1 className="text-4xl font-extrabold text-[#0a2342] mt-1 mb-4 leading-tight uppercase">CARGA TRIBUTÁRIA ATUAL</h1>
            <p className="text-lg text-slate-700 leading-snug">Agora queremos entender como está sua carga tributária hoje.</p>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">1. Você sabe quanto paga de imposto mensal (DAS ou equivalente):</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Sim" selected={data.etapa6!.sabeImpostoMensal === "Sim"} onClick={() => updateData("etapa6", "sabeImpostoMensal", "Sim")} />
               <Option label="Aproximadamente" selected={data.etapa6!.sabeImpostoMensal === "Aproximadamente"} onClick={() => updateData("etapa6", "sabeImpostoMensal", "Aproximadamente")} />
               <Option label="Não sei" selected={data.etapa6!.sabeImpostoMensal === "Não sei"} onClick={() => updateData("etapa6", "sabeImpostoMensal", "Não sei")} />
             </div>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">2. Valor médio mensal pago em imposto (DAS) dos últimos 3 meses:</p>
             {renderLineField("etapa6", "valorMedioImposto", "R$")}
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5 mb-8">
             <p className="text-xl font-bold text-[#0a2342]">3. Esse valor representa aproximadamente quanto do seu faturamento:</p>
             <div className="flex flex-col mb-1">
               <Option label="Até 5%" selected={data.etapa6!.representaFaturamento === "Até 5%"} onClick={() => updateData("etapa6", "representaFaturamento", "Até 5%")} />
               <Option label="5% a 10%" selected={data.etapa6!.representaFaturamento === "5% a 10%"} onClick={() => updateData("etapa6", "representaFaturamento", "5% a 10%")} />
               <Option label="10% a 20%" selected={data.etapa6!.representaFaturamento === "10% a 20%"} onClick={() => updateData("etapa6", "representaFaturamento", "10% a 20%")} />
               <Option label="Acima de 20%" selected={data.etapa6!.representaFaturamento === "Acima de 20%"} onClick={() => updateData("etapa6", "representaFaturamento", "Acima de 20%")} />
               <Option label="Não sabe" selected={data.etapa6!.representaFaturamento === "Não sabe"} onClick={() => updateData("etapa6", "representaFaturamento", "Não sabe")} />
             </div>
          </div>

          <div className="border-l-[3px] border-[#0a2342] pl-3 sm:pl-5">
             <p className="text-xl font-bold text-[#0a2342]">4. Você considera esse valor:</p>
             <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
               <Option label="Baixo" selected={data.etapa6!.consideraValor === "Baixo"} onClick={() => updateData("etapa6", "consideraValor", "Baixo")} />
               <Option label="Adequado" selected={data.etapa6!.consideraValor === "Adequado"} onClick={() => updateData("etapa6", "consideraValor", "Adequado")} />
               <Option label="Alto" selected={data.etapa6!.consideraValor === "Alto"} onClick={() => updateData("etapa6", "consideraValor", "Alto")} />
               <Option label="Não sei avaliar" selected={data.etapa6!.consideraValor === "Não sei avaliar"} onClick={() => updateData("etapa6", "consideraValor", "Não sei avaliar")} />
             </div>
          </div>
        </PageContainer>
      )}

      {step === 7 && (
        <PageContainer>
          <div className="flex flex-col items-center justify-center text-center h-full">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">✅</div>
            <h1 className="text-3xl font-bold text-[#0a2342] mb-4">Concluído!</h1>
            <p className="text-slate-700 text-xl leading-relaxed max-w-lg mb-8">
              Obrigado por preencher o Raio-X do Impacto Tributário. Suas respostas foram registradas com sucesso. A equipe de consultoria poderá acessar suas informações e gerar o PDF preenchido da sua atividade.
            </p>
            <Button onClick={() => navigate("/dashboard")} className="px-8 py-3 text-lg">Voltar ao meu painel</Button>
          </div>
        </PageContainer>
      )}

      {step >= 1 && step <= 5 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-10 flex justify-center">
           <div className="max-w-[794px] w-full flex justify-between items-center px-2">
             <Button variant="outline" onClick={() => step === 1 ? navigate("/dashboard") : handlePrev()}>{step === 1 ? "Cancelar" : "Voltar"}</Button>
             
             {step < 5 ? (
               <Button variant="primary" onClick={handleNext}>Próxima Página</Button>
             ) : (
               <Button variant="primary" onClick={handleSubmit}>Finalizar Atividade</Button>
             )}
           </div>
        </div>
      )}
    </div>
  );
}
