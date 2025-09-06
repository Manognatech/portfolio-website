import React from "react";

function Projects() {
  const projectList = [
    { title: "Portfolio Website", desc: "Personal portfolio using React.js" },
    { title: "Dashboard App", desc: "Data visualization with charts" },
    { title: "E-commerce UI", desc: "Frontend design using React and CSS" },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-cards">
        {projectList.map((proj, i) => (
          <div key={i} className="card">
            <h3>{proj.title}</h3>
            <p>{proj.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
