
import React from 'react';
import '../../css/main.css';

const projects = [
    {
        title: 'The Changing City',
        status: 'Live',
        link: 'https://thechangingcity-gamma.vercel.app/',
        linkLabel: 'Explore Project',
        description:
            'An interactive geospatial platform exploring how Denver evolves over time. Combines building footprints and construction permit data to visualize urban development through interactive 3D maps and spatial analysis.',
        technologies: [
            'Next.js',
            'TypeScript',
            'Python',
            'PostgreSQL',
            'PostGIS',
            'MapLibre',
        ],
        category: 'Geospatial Data Engineering',
    },
    {
        title: 'Animal Shelter Acoustics',
        status: 'In Progress',
        description:
            'An applied research project exploring how biomimicry and acoustic engineering can reduce noise exposure in animal shelters. Using acoustic simulation, controlled experiments, and material prototyping to investigate practical sound reduction solutions.',
        technologies: [
            'I-Simpa',
            'Acoustic Simulation',
            '3D Modeling',
            '3D Printing',
            'Biomimicry',
        ],
        category: 'Applied Research & Engineering',
    },
];

const Portfolio: React.FC = () => {
    return (
        <div id="portfolio" className="pb-60">
            <div className="container mx-auto px-4">

                <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                    {projects.map((project) => (
                        <article
                            key={project.title}
                            className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="flex items-center justify-between gap-3 mb-5">
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    {project.category}
                                </span>

                                <span
                                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${project.status === 'Live'
                                        ? 'bg-green-50 text-green-700'
                                        : 'bg-amber-50 text-amber-700'
                                        }`}
                                >
                                    {project.status}
                                </span>
                            </div>

                            <h3 className="mb-3 text-xl font-semibold text-gray-900">
                                {project.title}
                            </h3>

                            <p className="mb-6 text-sm leading-relaxed text-gray-600">
                                {project.description}
                            </p>

                            <div className="mt-auto">
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>

                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-900 transition-colors hover:text-blue-600"
                                    >
                                        {project.linkLabel}
                                        <span aria-hidden="true">→</span>
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Portfolio;
