import { useState } from "react";

function ProjectCard({ project, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(project.title);
    const [description, setDescription] = useState(project.description);

    const handleSave = () => {
        onEdit({ ...project, title, description });
        setIsEditing(false);
    };

    return (
        <div className="card">
            {isEditing ? (
                <>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Project title"
                    />
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Project description"
                    />
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button onClick={handleSave}>Save</button>
                        <button onClick={() => setIsEditing(false)}>Cancel</button>
                    </div>
                </>
            ) : (
                <>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button onClick={() => setIsEditing(true)}>Edit</button>
                        <button onClick={() => onDelete(project.id)}>Delete</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default ProjectCard;