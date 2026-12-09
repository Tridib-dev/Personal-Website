
const GROUPS = [
    { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS'] },
    { title: 'Backend & data', items: ['SQL', 'Database design', 'API development'] },
    { title: 'AI / Machine learning', items: ['Python', 'PyTorch', 'NumPy', "pandas", 'LangChain', 'LangGraph'] },
    { title: 'Tools', items: ['Git', 'Linux', 'Figma', 'VS Code' , "docker" , "goddot" ] },
]

export default function SkillsSection() {
    return(
        <section id="skills" className="bg-paper py-section">
            <div className="grid-editorial gap-y-12">
                <h2 className="col-span-full font-serif text-h2 text-moss lg:col-span-4">
                    Skills & Capabilities
                </h2>

                <div className="col-span-full grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
                    {GROUPS.map((g) => (
                        <div key={g.title} className="border-t pt-3">
                            <h3 className="text-small font-semibold text-moss">{g.title}</h3>
                            <ul className="mt-3 space-y-1 text-small">
                                {g.items.map((i) => (
                                    <li key={i}> {i} </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}