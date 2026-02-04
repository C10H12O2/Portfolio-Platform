import { useState } from "react";
import Header from "./components/Header";
import ProjectList from "./components/ProjectList";
import AddProjectForm from "./components/AddProjectForm";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects((prev) => [...prev, project]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <Header onSearch={setSearchTerm} />

      <section className="hero">
        <h1>Creative Portfolio</h1>
        <p>Explore our projects and see what we’ve been building.</p>
      </section>

      <main className="main-content">
        <AddProjectForm onAddProject={addProject} />
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  );
}

export default App;
