export default function Experience() {
  const timeline = [
    { role: "Web Developer (Off-site Co-op)", org: "Cummins Inc.", dates: "Jan 2025 – May 2025", bullets: [
      "Enhanced Opigno LMS; cut user-reported issues by 30%.",
      "Integrated bpmn.io for visual training diagrams in Drupal.",
      "Built 50+ reusable components with Tailwind/MUI; improved consistency and responsiveness.",
      "Shipped Drupal modules improving performance and modularity.",
      "Worked with Azure DevOps, Git, CI/CD in Agile teams; launched internal training portal."
    ]},
    { role: "Teaching Assistant (TA)", org: "University of Cincinnati", dates: "Aug 2023 – Dec 2023", bullets: [
      "Supported 500+ students with 1:1 doubt-solving and EV3 practicals.",
      "Ran tutoring sessions for Python, MATLAB, LabVIEW."
    ]},
    { role: "Software/Web Intern", org: "TOPS Technologies", dates: "May 2023 – Jul 2023", bullets: [
      "Built a React + Django recipe app end-to-end in 3 months.",
      "Automated wire label processing; reduced ops time by 60%.",
      "Migrated 25+ Tableau dashboards to cloud data sources."
    ]}
  ];
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="h2">Experience</h2>
        <div className="mt-6 space-y-4">
          {timeline.map((t, i) => (
            <div key={i} className="card p-5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <p className="font-semibold">{t.role} — {t.org}</p>
                <p className="subtle">{t.dates}</p>
              </div>
              <ul className="mt-3 list-disc pl-5 space-y-1">
                {t.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
