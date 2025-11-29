export default function Projects() {
  const projectList = [
    {
      title: "Weather App",
      desc: "A weather app built with React and deployed on Vercel.",
      link: "https://weather-app-xi-eight-76.vercel.app",
    },
    {
      title: "Expense Tracker App",
      desc: "A simple Expense Tracker app that helps users record, categorize, and monitor their daily spending in real time.",
      link: "https://expense-tracker-react-sand-eight.vercel.app",
    },
    {
      title: "To-Do App",
      desc: "A React-powered To-Do app that lets users create, manage, and track tasks with a clean and interactive interface.",
      link: "https://react-todo-eight-liard.vercel.app",
    },
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      {projectList.map((project, i) => (
        <div key={i} className="card">
          <h3 style={{ color: "#58a6ff" }}>{project.title}</h3>
          <p>{project.desc}</p>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn"
          >
            Go to my project →
          </a>
        </div>
      ))}
    </section>
  );
}
