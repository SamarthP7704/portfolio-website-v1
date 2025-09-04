export default function Skills() {
  const groups: Record<string, string[]> = {
    "Languages": ["Python","TypeScript","JavaScript","Java","C#","C++","SQL","HTML","CSS"],
    "AI/ML": ["LangChain","LangGraph","CrewAI","RAG","OpenAI","PyTorch","Scikit-learn","HuggingFace","Pandas","NumPy","n8n"],
    "Frontend": ["React.js","Next.js","Svelte","TailwindCSS","Bootstrap","Figma","UI/UX"],
    "Backend": [".NET (Blazor/MAUI/MVC)","Node.js","FastAPI","Prisma","GraphQL","REST APIs","JWT","OAuth2","Django","Drupal"],
    "Cloud & DevOps": ["Azure","AWS","GCP","Docker","Kubernetes","GitHub Actions","CI/CD","Supabase","Vercel","Jira","Postman"]
  };
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="h2">Skills</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(groups).map(([k, vals]) => (
            <div key={k} className="card p-5">
              <p className="font-semibold">{k}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {vals.map(v => <span key={v} className="badge">{v}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
