import ProjectCard from "../components/ProjectCard";
function Projects(){
    return (
            <main>
                <h1>Proejects</h1>

                <ProjectCard 
                title="Enrollment System"
                description="Student can sign up and enroll subjects online"
                tech="React, Tailwind CSS"
                />
                <ProjectCard 
                title="To-Do List Application"
                description="Student tract the tasks or assignment"
                tech="React, Tailwind CSS, Mobile"
                />
                <ProjectCard 
                title="Weather Application"
                description="Show the student about the weather forecast"
                tech="React, Tailwind CSS"
                />

            </main>
    );
}

export default Projects;