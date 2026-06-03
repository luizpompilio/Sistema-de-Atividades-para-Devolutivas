import { useState, useRef, useEffect } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { SubmissionData, User } from "../../types";
import { store } from "../../store";
import { Button } from "../ui";
import PDFTemplate from "../PDFTemplate/PDFTemplate";
import { FileText, Download, Check, Eye, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<SubmissionData[]>([]);
  const [usersMap, setUsersMap] = useState<Record<string, User>>({});
  const [generating, setGenerating] = useState<string | null>(null);
  const [viewing, setViewing] = useState<{sub: SubmissionData, user: User} | null>(null);
  const pdfRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = store.getCurrentUser();
    if (!currentUser || currentUser.role !== "admin") {
      navigate("/");
      return;
    }
    
    setSubmissions(store.getSubmissions());
    const users = store.getUsers();
    const map: Record<string, User> = {};
    users.forEach(u => map[u.id] = u);
    setUsersMap(map);
  }, [navigate]);

  const handleGeneratePDF = async (submission: SubmissionData) => {
    setGenerating(submission.id);
    const u = usersMap[submission.userId];
    setViewing({ sub: submission, user: u });
    
    // Give react time to render the PDFTemplate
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
        
        // Use Blob and anchor to force download, which is more reliable in iframes
        const pdfBlob = doc.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);
        const link = document.createElement("a");
        link.href = pdfUrl;
        link.download = `Raio_X_${u?.nomeEmpresa || "Empresa"}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(pdfUrl), 1000);
        
        store.updateSubmission(submission.id, { status: "PDF gerado" });
        setSubmissions(store.getSubmissions());
      } catch (e) {
        console.error("PDF generation failed", e);
        alert("Ocorreu um erro ao gerar o PDF. Tente novamente.");
      } finally {
        setGenerating(null);
        setViewing(null);
      }
    }, 1000);
  };

  const handleMarkSent = (id: string) => {
    store.updateSubmission(id, { status: "Enviado" });
    setSubmissions(store.getSubmissions());
  };

  const handleLogout = () => {
    store.setCurrentUser(null);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 sm:p-12">
       <div className="max-w-7xl mx-auto">
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
           <div>
             <h1 className="text-3xl font-bold tracking-tight text-slate-900">Painel Administrativo</h1>
             <p className="text-slate-500 mt-2">
               Total de empresas: {Object.values(usersMap).filter(u => u.role === "company").length} | 
               Total de respostas: {submissions.length}
             </p>
           </div>
           <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
             <LogOut size={16} /> Sair
           </Button>
         </div>

         <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <div className="overflow-x-auto">
             <table className="w-full text-left text-sm whitespace-nowrap">
               <thead className="bg-slate-50 border-b border-slate-200">
                 <tr>
                   <th className="px-6 py-4 font-semibold text-slate-700">Empresa</th>
                   <th className="px-6 py-4 font-semibold text-slate-700">Responsável</th>
                   <th className="px-6 py-4 font-semibold text-slate-700">CNPJ</th>
                   <th className="px-6 py-4 font-semibold text-slate-700">Telefone</th>
                   <th className="px-6 py-4 font-semibold text-slate-700">E-mail</th>
                   <th className="px-6 py-4 font-semibold text-slate-700">Data</th>
                   <th className="px-6 py-4 font-semibold text-slate-700">Status</th>
                   <th className="px-6 py-4 font-semibold text-slate-700 text-right">Ações</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {submissions.map(sub => {
                   const u = usersMap[sub.userId];
                   if (!u) return null;
                   return (
                   <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                     <td className="px-6 py-4 font-medium text-slate-900">{u.nomeEmpresa}</td>
                     <td className="px-6 py-4 text-slate-600">{u.nomeResponsavel}</td>
                     <td className="px-6 py-4 text-slate-600">{u.cnpj}</td>
                     <td className="px-6 py-4 text-slate-600">{u.telefone}</td>
                     <td className="px-6 py-4 text-slate-600">{u.email}</td>
                     <td className="px-6 py-4 text-slate-600">{new Date(sub.createdAt).toLocaleDateString("pt-BR")}</td>
                     <td className="px-6 py-4">
                       <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold
                         ${sub.status === "Respondido" ? "bg-amber-100 text-amber-800" : 
                           sub.status === "PDF gerado" ? "bg-blue-100 text-blue-800" : "bg-emerald-100 text-emerald-800"}
                       `}>
                         {sub.status}
                       </span>
                     </td>
                     <td className="px-6 py-4 pr-6 flex gap-2 justify-end">
                       <Button 
                         variant="primary" 
                         className="py-2 px-3 text-sm flex items-center gap-2"
                         disabled={generating === sub.id}
                         onClick={() => handleGeneratePDF(sub)}
                       >
                         {generating === sub.id ? "Gerando..." : <><FileText size={16} /> Gerar PDF</>}
                       </Button>
                       {sub.status !== "Enviado" && (
                         <Button variant="outline" className="py-2 px-3 text-sm" onClick={() => handleMarkSent(sub.id)}>
                           <Check size={16} /> Enviado
                         </Button>
                       )}
                     </td>
                   </tr>
                 )})}
                 {submissions.length === 0 && (
                   <tr>
                     <td colSpan={8} className="px-6 py-12 text-center text-slate-500">Nenhuma atividade respondida ainda.</td>
                   </tr>
                 )}
               </tbody>
             </table>
           </div>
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
