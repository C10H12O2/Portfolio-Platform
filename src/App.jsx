import { useState } from "react";
import Header from "./components/Header";
import ProjectList from "./components/ProjectList";
import AddProjectForm from "./components/AddProjectForm";
import "./App.css";
import About from "./components/About";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects((prev) => [...prev, project]);
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter(project => project.id !== id));
  };

  const editProject = (updatedProject) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === updatedProject.id ? updatedProject : project
      )
    );
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Router>
      <div className="app">
        <Header onSearch={setSearchTerm} />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <section className="add-project-section">
                    <AddProjectForm onAddProject={addProject} />
                  </section>

                  <section className="projects-section">
                    <ProjectList
                      projects={filteredProjects}
                      onDelete={deleteProject}
                      onEdit={editProject}
                    />
                  </section>
                </>
              }
            />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;