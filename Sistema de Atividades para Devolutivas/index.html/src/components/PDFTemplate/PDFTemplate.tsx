import React, { forwardRef } from "react";
import { SubmissionData, User } from "../../types";
import { formatCurrency, cn } from "../../lib/utils";

interface PDFTemplateProps {
  data: SubmissionData;
  user: User;
}

const Page = ({ children, bg = "bg-[#f4f6f8]" }: { children: React.ReactNode, bg?: string }) => (
  <div className={cn("w-[794px] h-[1123px] flex flex-col relative overflow-hidden shrink-0", bg)} style={{ boxSizing: "border-box" }}>
    <style>{`
      .pdf-page, .pdf-page * {
        border-color: #e2e8f0;
        outline-color: transparent;
        text-decoration-color: transparent;
        caret-color: transparent;
        column-rule-color: transparent;
      }
      .pdf-page {
        color: #0f172a;
      }
    `}</style>
    <div className="pdf-page h-full flex flex-col flex-1">
      {children}
    </div>
  </div>
);

const RadioOption = ({ label, selected }: { label: string, selected: boolean }) => (
  <span className="inline-flex items-center gap-1 mr-4 whitespace-nowrap">
    <span className="font-bold text-lg">( {selected ? "X" : "  "} )</span> {label}
  </span>
);

const TitleArea = ({ title, subtitle, desc }: { title: string, subtitle?: string, desc?: string }) => (
  <div className="mb-6">
    <h2 className="text-2xl font-bold text-[#1e293b]">Atividade</h2>
    <h1 className="text-4xl font-extrabold text-[#0a2342] mt-1 mb-4 leading-tight uppercase">{title}</h1>
    {subtitle && <p className="text-lg text-[#334155] leading-snug">{subtitle}</p>}
    {desc && <p className="text-lg text-[#334155] mt-4 leading-snug">{desc}</p>}
  </div>
);

const Q = ({ num, text, desc }: { num: string | number, text: string, desc?: string }) => (
  <div className="mb-2">
    <p className="text-xl font-bold text-[#0a2342]">
      {num}. {text}
    </p>
    {desc && <p className="text-sm text-[#475569] mb-1">{desc}</p>}
  </div>
);

const TextField = ({ value, prefix = "" }: { value?: string, prefix?: string }) => (
  <div className="bg-[#ffffff] rounded-2xl min-h-[48px] px-4 py-3 mt-2 text-lg text-[#1e293b] border border-[#f1f5f9] flex items-center">
    {prefix && <span className="mr-2 font-bold">{prefix}</span>}
    {value || ""}
  </div>
);

const LineField = ({ value, prefix = "" }: { value?: string, prefix?: string }) => (
  <div className="flex items-end text-xl font-bold text-[#0a2342] mt-2 mb-4">
    {prefix && <span className="mr-2">{prefix}</span>}
    <div className="border-b-2 border-[#0a2342] w-64 pb-1 ml-1 font-normal text-lg">{value || ""}</div>
  </div>
);

const PDFTemplate = forwardRef<HTMLDivElement, PDFTemplateProps>(({ data, user }, ref) => {
  if (!user) return null;
  return (
    <div ref={ref} className="bg-[#ffffff]" style={{ width: "794px" }}>
      {/* CAPA */}
      <Page bg="bg-[#f0f3f5]">
        <div className="absolute top-20 right-20 w-48 h-48 opacity-50 flex items-center justify-center">
          <div className="text-6xl text-[#10b981] font-bold rotate-12">💸</div>
          <div className="text-4xl text-[#34d399] font-bold -rotate-12 absolute -top-8 -left-8">💸</div>
        </div>
        <div className="flex-1 flex flex-col justify-center px-16">
          <div className="inline-block bg-[#ffedd5] px-4 py-1 rounded-full border-2 border-[#fdba74] w-fit mb-2">
            <h1 className="text-[5rem] font-extrabold text-[#000000] leading-none">RAIO-X</h1>
          </div>
          <h1 className="text-[4rem] font-extrabold text-[#000000] leading-tight">DO IMPACTO<br/>TRIBUTÁRIO</h1>
          <div className="bg-[#ffffff] px-8 py-6 rounded-full mt-16 border border-[#f1f5f9] w-fit min-w-[300px] shadow-sm flex items-center">
             <p className="text-2xl font-bold text-[#0a2342] uppercase">{user.nomeEmpresa}</p>
          </div>
        </div>
      </Page>

      {/* PG 2 - Perfil Tributario */}
      <Page>
        <div className="px-16 py-20 flex-1 flex flex-col">
          <TitleArea 
            title="PERFIL TRIBUTÁRIO DO NEGÓCIO" 
            subtitle="Para entender como a Reforma Tributária pode impactar seu negócio, primeiro precisamos conhecer sua estrutura atual." 
            desc="Responda com base na realidade da sua empresa hoje." 
          />
          <div className="space-y-8 mt-6">
            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="1" text="Seu regime atual:" desc="Essa informação mostra como seu negócio se posiciona hoje no sistema tributário." />
              <RadioOption label="MEI" selected={data.etapa1.regime === "MEI"} />
              <RadioOption label="Simples Nacional" selected={data.etapa1.regime === "Simples Nacional"} />
              <RadioOption label="Lucro Presumido" selected={data.etapa1.regime === "Lucro Presumido"} />
              <RadioOption label="Não sei" selected={data.etapa1.regime === "Não sei"} />
            </div>
            
            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="2" text="Seu cliente principal é:" desc="Essa informação mostra como seu negócio se posiciona hoje no sistema tributário." />
              <RadioOption label="Consumidor final" selected={data.etapa1.cliente === "Consumidor final"} />
              <RadioOption label="Outras empresas" selected={data.etapa1.cliente === "Outras empresas"} />
              <RadioOption label="Ambos" selected={data.etapa1.cliente === "Ambos"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="3" text="Qual é o seu principal produto?" />
              <TextField value={data.etapa1.produtoPrincipal} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="4" text="Seu faturamento médio mensal aproximado é:" desc="O faturamento ajuda a entender o porte e o nível de estrutura do negócio." />
              <div className="flex space-y-2 flex-col mt-2">
                <RadioOption label="Até R$ 5 mil" selected={data.etapa1.faturamento === "Até R$ 5 mil"} />
                <RadioOption label="R$ 5 mil – R$ 20 mil" selected={data.etapa1.faturamento === "R$ 5 mil – R$ 20 mil"} />
                <RadioOption label="R$ 20 mil – R$ 50 mil" selected={data.etapa1.faturamento === "R$ 20 mil – R$ 50 mil"} />
                <RadioOption label="Acima de R$ 50 mil" selected={data.etapa1.faturamento === "Acima de R$ 50 mil"} />
              </div>
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="5" text="Seu negócio vende mais:" desc="O tipo de produto vendido muda a forma como os impostos impactam sua margem." />
              <RadioOption label="Produto próprio" selected={data.etapa1.vendeMais === "Produto próprio"} />
              <RadioOption label="Produto de terceiros para revenda" selected={data.etapa1.vendeMais === "Produto de terceiros para revenda"} />
              <RadioOption label="Ambos" selected={data.etapa1.vendeMais === "Ambos"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="6" text="O que você mais gostaria de entender melhor sobre impostos no seu negócio?" />
              <TextField value={data.etapa1.entenderMelhor} />
            </div>
          </div>
        </div>
      </Page>

      {/* PG 3 - Nível de Consciência */}
      <Page>
        <div className="px-16 py-12 flex-1 flex flex-col">
          <TitleArea 
            title="NÍVEL DE CONSCIÊNCIA FINANCEIRA E TRIBUTÁRIA" 
            subtitle="Agora vamos simular como mudanças tributárias podem afetar seu resultado. Responda com base no seu principal produto."
          />
          <div className="space-y-6 mt-4">
            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="1" text="Qual é o custo médio do seu produto?" />
              <LineField prefix="R$" value={data.etapa2.custoMedio} />
            </div>
            
            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="2" text="Qual é o preço de venda?" />
              <LineField prefix="R$" value={data.etapa2.precoVenda} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="3" text="Despesas (fixas + variáveis rateadas por produto):" />
              <LineField prefix="R$" value={data.etapa2.despesas} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="4" text="Seu lucro hoje é:" desc="Essa informação mostra seu nível de controle sobre o resultado." />
              <RadioOption label="Claro e calculado" selected={data.etapa2.lucroHoje === "Claro e calculado"} />
              <RadioOption label="Aproximado" selected={data.etapa2.lucroHoje === "Aproximado"} />
              <RadioOption label="Não sei" selected={data.etapa2.lucroHoje === "Não sei"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="5" text="Se houver aumento de custos ou impostos, você:" desc="Entender isso mostra se você domina a lógica financeira do seu negócio." />
              <RadioOption label="Ajusta o preço" selected={data.etapa2.seAumento === "Ajusta o preço"} />
              <RadioOption label="Reduz a margem" selected={data.etapa2.seAumento === "Reduz a margem"} />
              <RadioOption label="Não sabe o impacto" selected={data.etapa2.seAumento === "Não sabe o impacto"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="6" text="Se o custo do produto aumentar, você consegue calcular o novo preço?" desc="Isso indica sua capacidade de adaptação ao novo cenário." />
              <RadioOption label="Sim" selected={data.etapa2.capacidadeCalcular === "Sim"} />
              <RadioOption label="Mais ou menos" selected={data.etapa2.capacidadeCalcular === "Mais ou menos"} />
              <RadioOption label="Não" selected={data.etapa2.capacidadeCalcular === "Não"} />
            </div>
          </div>
        </div>
      </Page>

      {/* PG 4 - Cadeia de Fornecimento */}
      <Page>
        <div className="px-16 py-20 flex-1 flex flex-col">
          <TitleArea 
            title="CADEIA DE FORNECIMENTO" 
            subtitle="Agora vamos entender como sua cadeia de compra pode impactar seu negócio."
          />
          <div className="space-y-8 mt-6">
            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="1" text="Você compra principalmente de:" />
              <RadioOption label="MEI" selected={data.etapa3.compraDe === "MEI"} />
              <RadioOption label="Empresas do Simples" selected={data.etapa3.compraDe === "Empresas do Simples"} />
              <RadioOption label="Indústria / fornecedores maiores" selected={data.etapa3.compraDe === "Indústria / fornecedores maiores"} />
            </div>
            
            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="2" text="Seu fornecedor emite nota com imposto destacado?" />
              <RadioOption label="Sim" selected={data.etapa3.fornecedorEmiteNota === "Sim"} />
              <RadioOption label="Não" selected={data.etapa3.fornecedorEmiteNota === "Não"} />
              <RadioOption label="Não sei" selected={data.etapa3.fornecedorEmiteNota === "Não sei"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="3" text="Você sabe se essa compra gera crédito tributário?" desc="Quem te fornece pode impactar diretamente seus custos e sua competitividade." />
              <RadioOption label="Sim" selected={data.etapa3.geraCredito === "Sim"} />
              <RadioOption label="Não" selected={data.etapa3.geraCredito === "Não"} />
              <RadioOption label="Não sei" selected={data.etapa3.geraCredito === "Não sei"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="4" text="Você considera aspectos tributários ao escolher fornecedores:" desc="Essa etapa identifica como sua cadeia de compra pode influenciar custos e margem." />
              <RadioOption label="Sim" selected={data.etapa3.consideraTributosFornecedor === "Sim"} />
              <RadioOption label="Não" selected={data.etapa3.consideraTributosFornecedor === "Não"} />
              <RadioOption label="Não sabe" selected={data.etapa3.consideraTributosFornecedor === "Não sabe"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="5" text="Você costuma comprar sempre dos mesmos fornecedores:" />
              <RadioOption label="Sim" selected={data.etapa3.compraMesmos === "Sim"} />
              <RadioOption label="Não" selected={data.etapa3.compraMesmos === "Não"} />
              <RadioOption label="Não sei" selected={data.etapa3.compraMesmos === "Não sei"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="6" text="Você compara mais de uma opção de fornecedor antes de comprar:" />
              <RadioOption label="Sempre" selected={data.etapa3.comparaFornecedor === "Sempre"} />
              <RadioOption label="Às vezes" selected={data.etapa3.comparaFornecedor === "Às vezes"} />
              <RadioOption label="Raramente" selected={data.etapa3.comparaFornecedor === "Raramente"} />
              <RadioOption label="Nunca" selected={data.etapa3.comparaFornecedor === "Nunca"} />
            </div>
          </div>
        </div>
      </Page>

      {/* PG 5 - Percepção de Impacto */}
      <Page>
        <div className="px-16 py-20 flex-1 flex flex-col">
          <TitleArea 
            title="PERCEPÇÃO DE IMPACTO" 
            subtitle="Agora queremos entender sua percepção sobre fatores que impactam o negócio."
          />
          <div className="space-y-6 mt-6">
            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="1" text="Hoje, o que mais impacta sua margem:" />
              <RadioOption label="Custo do produto" selected={data.etapa4.impactoMargem === "Custo do produto"} />
              <RadioOption label="Despesas" selected={data.etapa4.impactoMargem === "Despesas"} />
              <RadioOption label="Impostos" selected={data.etapa4.impactoMargem === "Impostos"} />
              <RadioOption label="Não sabe identificar" selected={data.etapa4.impactoMargem === "Não sabe identificar"} />
            </div>
            
            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="2" text="Qual é hoje sua maior dificuldade na gestão do negócio?" desc="(exemplo: Controle financeiro / Organizar despesas / Falta de planejamento.)" />
              <TextField value={data.etapa4.dificuldadeGestao} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="3" text="Você acredita que fatores externos podem impactar seu resultado?" desc="Empresas que geram crédito costumam ser mais atrativas dentro da cadeia de negócios." />
              <RadioOption label="Sim" selected={data.etapa4.fatoresExternos === "Sim"} />
              <RadioOption label="Não" selected={data.etapa4.fatoresExternos === "Não"} />
              <RadioOption label="Não sei" selected={data.etapa4.fatoresExternos === "Não sei"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="4" text="Qual é hoje a maior dificuldade para precificar corretamente?" desc="(exemplo: Não sei calcular margem / Concorrência barata / Falta de controle de custos / Medo de perder cliente.)" />
              <TextField value={data.etapa4.dificuldadePrecificar} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="5" text="Seu nível de entendimento sobre custos e impostos hoje é:" />
              <RadioOption label="Claro" selected={data.etapa4.entendimentoCustos === "Claro"} />
              <RadioOption label="Parcial" selected={data.etapa4.entendimentoCustos === "Parcial"} />
              <RadioOption label="Baixo" selected={data.etapa4.entendimentoCustos === "Baixo"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="6" text="Qual mudança você acredita que poderia melhorar o resultado do seu negócio hoje?" desc="(exemplo: Aumentar preço / Reduzir custos / Melhorar controle.)" />
              <TextField value={data.etapa4.mudancaMelhorar} />
            </div>
          </div>
        </div>
      </Page>

      {/* PG 6 - Classificação e Carga */}
      <Page>
        <div className="px-16 py-12 flex-1 flex flex-col">
          <TitleArea title="CLASSIFICAÇÃO FISCAL DO PRODUTO" subtitle="Agora vamos entender como seu produto está classificado." />
          <div className="space-y-6 mt-4">
            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="1" text="Você sabe qual é o NCM do seu principal produto:" />
              <RadioOption label="Sim" selected={data.etapa5.sabeNCM === "Sim"} />
              <RadioOption label="Não" selected={data.etapa5.sabeNCM === "Não"} />
              <RadioOption label="Não tenho certeza" selected={data.etapa5.sabeNCM === "Não tenho certeza"} />
            </div>
            
            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="2" text="Você sabe se o produto possui classificação tributária específica (ex: cClassTrib ou equivalente):" />
              <RadioOption label="Sim" selected={data.etapa5.possuiClassTrib === "Sim"} />
              <RadioOption label="Não" selected={data.etapa5.possuiClassTrib === "Não"} />
              <RadioOption label="Não sei" selected={data.etapa5.possuiClassTrib === "Não sei"} />
            </div>

            <div className="border-l-4 border-[#0a2342] pl-4">
              <Q num="3" text="Você já comparou seu produto com outras classificações possíveis na tabela:" />
              <RadioOption label="Sim" selected={data.etapa5.comparouTabela === "Sim"} />
              <RadioOption label="Não" selected={data.etapa5.comparouTabela === "Não"} />
              <RadioOption label="Não sei como fazer" selected={data.etapa5.comparouTabela === "Não sei como fazer"} />
            </div>
          </div>

          <div className="mt-12">
            <h1 className="text-4xl font-extrabold text-[#0a2342] mb-4 uppercase">CARGA TRIBUTÁRIA ATUAL</h1>
            <p className="text-lg text-[#334155] mb-6">Agora queremos entender como está sua carga tributária hoje.</p>

            <div className="space-y-6">
              <div className="border-l-4 border-[#0a2342] pl-4">
                <Q num="1" text="Você sabe quanto paga de imposto mensal (DAS ou equivalente):" />
                <RadioOption label="Sim" selected={data.etapa6.sabeImpostoMensal === "Sim"} />
                <RadioOption label="Aproximadamente" selected={data.etapa6.sabeImpostoMensal === "Aproximadamente"} />
                <RadioOption label="Não sei" selected={data.etapa6.sabeImpostoMensal === "Não sei"} />
              </div>
              
              <div className="border-l-4 border-[#0a2342] pl-4">
                <Q num="2" text="Valor médio mensal pago em imposto (DAS) dos últimos 3 meses:" />
                <LineField prefix="R$" value={data.etapa6.valorMedioImposto} />
              </div>

              <div className="border-l-4 border-[#0a2342] pl-4">
                <Q num="3" text="Esse valor representa aproximadamente quanto do seu faturamento:" />
                <RadioOption label="Até 5%" selected={data.etapa6.representaFaturamento === "Até 5%"} />
                <RadioOption label="5% a 10%" selected={data.etapa6.representaFaturamento === "5% a 10%"} />
                <RadioOption label="10% a 20%" selected={data.etapa6.representaFaturamento === "10% a 20%"} />
                <RadioOption label="Acima de 20%" selected={data.etapa6.representaFaturamento === "Acima de 20%"} />
                <RadioOption label="Não sabe" selected={data.etapa6.representaFaturamento === "Não sabe"} />
              </div>

              <div className="border-l-4 border-[#0a2342] pl-4">
                <Q num="4" text="Você considera esse valor:" />
                <RadioOption label="Baixo" selected={data.etapa6.consideraValor === "Baixo"} />
                <RadioOption label="Adequado" selected={data.etapa6.consideraValor === "Adequado"} />
                <RadioOption label="Alto" selected={data.etapa6.consideraValor === "Alto"} />
                <RadioOption label="Não sei avaliar" selected={data.etapa6.consideraValor === "Não sei avaliar"} />
              </div>
            </div>
          </div>
        </div>
      </Page>
    </div>
  );
});

PDFTemplate.displayName = "PDFTemplate";
export default PDFTemplate;
