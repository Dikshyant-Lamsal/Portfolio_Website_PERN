// client/src/components/Skills.jsx
// Static skill categories — updated to reflect current full skill set.
// No architecture changes; only SKILL_CATEGORIES data updated.

import './Skills.css'

export default function Skills() {
    return (
        <section className="skills" id="skills">
            <div className="skills-header">
                <span className="section-eyebrow">What I work with</span>
                <h2 className="section-title">Skills</h2>
                <span className="section-line" aria-hidden="true" />
            </div>
            <div className="skills-grid">
                {SKILL_CATEGORIES.map((category, i) => (
                    <SkillCard key={category.title} category={category} index={i} />
                ))}
            </div>
        </section>
    )
}

function SkillCard({ category, index }) {
    return (
        <div className="skill-card" style={{ animationDelay: `${index * 0.08}s` }}>
            <div className="skill-card-header">
                <span className="skill-icon" aria-hidden="true">{category.icon}</span>
                <h3 className="skill-category">{category.title}</h3>
            </div>
            <ul className="skill-list" aria-label={`${category.title} skills`}>
                {category.skills.map(skill => (
                    <li key={skill.name} className="skill-badge">
                        <span className="skill-dot" aria-hidden="true" />
                        <span className="skill-name">{skill.name}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

const SKILL_CATEGORIES = [
    {
        title: 'Languages',
        icon: '{ }',
        skills: [
            { name: 'Python' },
            { name: 'JavaScript' },
            { name: 'Java' },
            { name: 'C' },
            { name: 'SQL' },
        ],
    },
    {
        title: 'Machine Learning & AI',
        icon: '🧠',
        skills: [
            { name: 'PyTorch' },
            { name: 'scikit-learn' },
            { name: 'Hugging Face Transformers' },
            { name: 'Graph Neural Networks' },
            { name: 'Reinforcement Learning' },
            { name: 'Pandas & NumPy' },
        ],
    },
    {
        title: 'MLOps & Data Engineering',
        icon: '📊',
        skills: [
            { name: 'MLflow' },
            { name: 'Apache Airflow' },
            { name: 'Docker' },
            { name: 'FastAPI' },
            { name: 'ETL Pipelines' },
            { name: 'Streamlit' },
        ],
    },
    {
        title: 'Frontend',
        icon: '🖥',
        skills: [
            { name: 'React' },
            { name: 'HTML5' },
            { name: 'CSS3' },
            { name: 'Vite' },
            { name: 'Electron' },
            { name: 'EJS' },
        ],
    },
    {
        title: 'Backend',
        icon: '⚙️',
        skills: [
            { name: 'Node.js' },
            { name: 'Express.js' },
            { name: 'REST APIs' },
            { name: 'JWT Authentication' },
        ],
    },
    {
        title: 'Databases',
        icon: '🗄',
        skills: [
            { name: 'PostgreSQL' },
            { name: 'MySQL' },
            { name: 'MongoDB' },
            { name: 'Snowflake' },
            { name: 'Supabase' },
        ],
    },
    {
        title: 'Cloud & Deployment',
        icon: '☁️',
        skills: [
            { name: 'Vercel' },
            { name: 'Render' },
            { name: 'Neon' },
            { name: 'Microsoft Azure' },
        ],
    },
    {
        title: 'Tools & Platforms',
        icon: '🔧',
        skills: [
            { name: 'Git & GitHub' },
            { name: 'VS Code' },
            { name: 'Cloudinary' },
            { name: 'pytest' },
        ],
    },
    {
        title: 'Domains',
        icon: '🚀',
        skills: [
            { name: 'Machine Learning' },
            { name: 'Deep Learning' },
            { name: 'Full Stack Development' },
            { name: 'MLOps' },
            { name: 'Data Engineering' },
        ],
    },
]