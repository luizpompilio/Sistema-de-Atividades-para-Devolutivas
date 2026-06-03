import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { store } from "../../store";
import { SubmissionData, User } from "../../types";
import { Button } from "../ui";
import { FileText, LogOut, Plus } from "lucide-react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import PDFTemplate from "../PDFTemplate/PDFTemplate";
import { useRef } from "react";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionData[]>([]);
  const [generating, setGenerating] = useState<string | null>(null);
  const [viewing, setViewing] = useState<{sub: SubmissionData, user: User} | null>(null);
  const pdfRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentUser = store.getCurrentUser();
    if (!currentUser || currentUser.role !== "company") {
      navigate("/");
      return;
    }
    setUser(currentUser);
    const allSubs = store.getSubmissions();
    setSubmissions(allSubs.filter(s => s.userId === currentUser.id));
  }, [navigate]);

  const handleLogout = () => {
    store.setCurrentUser(null);
    navigate("/");
  };

  const handleGeneratePDF = (submission: SubmissionData) => {
    if (!user) return;
    setGenerating(submission.id);
    setViewing({ sub: submission, user });
    
    setTimeout(async () => {
      try {
        if (!pdfRef.current) throw new Error("PDF ref not found");
        
        const doc = new jsPDF("p", "pt", "a4");
        const pages = Array.from(pdfRef.current.children) as HTMLElement[];
        
        for (let i = 0; i < pages.length; i++) {
          const canvas = await html2canvas(pages[i], { 
            scale: 2, 
            useCORS: true,
            logging: false,
            windowWidth: 794
          });
          const imgData = canvas.toDataURL("image/jpeg", 0.95);
          const pdfWidth = doc.internal.pageSize.getWidth();
          const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
          
          if (i > 0) doc.addPage();
          doc.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);
        }
        
        const pdfBlob = doc.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);
        const link = document.createElement("a");
        link.href = pdfUrl;
        link.download = `Raio_X_${user.nomeEmpresa}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(pdfUrl), 1000);
        
      } catch (e) {
        console.error("PDF generation failed", e);
        alert("Ocorreu um erro ao gerar o PDF. Tente novamente.");
      } finally {
        setGenerating(null);
        setViewing(null);
      }
    }, 1000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#f4f6f8] p-6 sm:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0a2342] uppercase text-left">Raio-X do Impacto Tributário</h1>
            <p className="text-slate-600 mt-2">Bem-vindo(a), <span className="font-semibold text-slate-900">{user.nomeEmpresa}</span>. Nesta área, você poderá responder a atividade Raio-X do Impacto Tributário e acessar seus PDFs preenchidos.</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="shrink-0 flex items-center gap-2">
            <LogOut size={16} /> Sair
          </Button>
        </div>

        <div className="flex gap-4 mb-8">
          <Link to="/form" className="flex-1">
            <Button className="w-full flex items-center justify-center gap-2 py-4 text-lg">
              <Plus size={20} /> Responder nova atividade
            </Button>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden p-6">
          <h2 className="text-xl font-bold text-[#0a2342] mb-4">Minhas Respostas</h2>
          
          {submissions.length === 0 ? (
            <div className="text-slate-500 py-8 text-center bg-slate-50 rounded-lg">Você ainda não respondeu nenhuma atividade.</div>
          ) : (
            <div className="space-y-4">
              {submissions.map(sub => (
                <div key={sub.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-slate-200 rounded-xl hover:border-emerald-200 hover:bg-emerald-50/30 transition-colors">
                  <div>
                     <div className="font-semibold text-slate-800">Atividade de {new Date(sub.createdAt).toLocaleDateString("pt-BR")}</div>
                     <div className="text-sm text-slate-500 mt-1">Status: 
                       <span className={`ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold
                         ${sub.status === "Respondido" ? "bg-amber-100 text-amber-800" : 
                           sub.status === "Em análise" ? "bg-blue-100 text-blue-800" : "bg-emerald-100 text-emerald-800"}
                       `}>
                         {sub.status}
                       </span>
                     </div>
                  </div>
                  <Button 
                    variant="outline" 
                    className="mt-4 sm:mt-0 flex items-center gap-2"
                    disabled={generating === sub.id}
                    onClick={() => handleGeneratePDF(sub)}
                  >
                    {generating === sub.id ? "Gerando..." : <><FileText size={16} /> Baixar PDF</>}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {viewing && (
         <div style={{ position: "absolute", top: "-15000px", left: "-15000px", zIndex: -100 }}>
           <PDFTemplate data={viewing.sub} user={viewing.user} ref={pdfRef} />
         </div>
       )}
    </div>
  );
}
