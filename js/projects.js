const projects = [
    {
        title: "AI Task Automator",
        desc: "Built with Python and TypeScript to automate repetitive Jira tasks.",
        link: "#"
    },
    {
        title: "E-Commerce Engine",
        desc: "A high-performance storefront using Next.js and Stripe API.",
        link: "#"
    }
];

const container = document.getElementById('project-container');

projects.forEach(project => {
    const card = `
        <div class="project-card">
            <h3>${project.title}</h3>
            <p>${project.desc}</p>
            <a href="${project.link}" style="color: #00ff95;">Source Code →</a>
        </div>
    `;
    container.innerHTML += card;
});