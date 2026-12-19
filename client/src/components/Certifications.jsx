// client/src/components/Certifications.jsx
// Static certifications grid — all current credentials and achievements.

import './Certifications.css'

const CERTIFICATIONS = [
    {
        title: 'Machine Learning Specialization',
        issuer: 'DeepLearning.AI & Stanford Online — Coursera',
        year: '2026',
        icon: '🤖',
    },
    {
        title: 'Neural Networks and Deep Learning',
        issuer: 'DeepLearning.AI — Coursera',
        year: '2026',
        icon: '🧠',
    },
    {
        title: 'The Complete Full-Stack Web Development Bootcamp',
        issuer: 'Udemy — Dr. Angela Yu',
        year: '2025',
        icon: '🌐',
    },
    {
        title: '100 Days of Python Bootcamp',
        issuer: 'Udemy — Angela Yu',
        year: '2025',
        icon: '🐍',
    },
]

export default function Certifications() {
    return (
        <section className="certifications" id="certifications">

            <div className="cert-header">
                <span className="section-eyebrow">Credentials & achievements</span>
                <h2 className="section-title">Certifications</h2>
                <span className="section-line" aria-hidden="true" />
            </div>

            <div className="cert-grid">
                {CERTIFICATIONS.map((cert, i) => (
                    <div className="cert-card" key={i}>
                        <span className="cert-icon" aria-hidden="true">{cert.icon}</span>
                        <div className="cert-info">
                            <h3 className="cert-title">{cert.title}</h3>
                            <p className="cert-issuer">{cert.issuer}</p>
                        </div>
                        <div className="cert-meta">
                            {cert.achievement && (
                                <span className="cert-achievement">{cert.achievement}</span>
                            )}
                            <span className="cert-year">{cert.year}</span>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    )
}