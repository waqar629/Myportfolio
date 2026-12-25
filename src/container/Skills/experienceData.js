// Work experience, newest first. Every text field has an English and a German version.
const experiences = [
  {
    id: 'amazon-erf1',
    current: true,
    period: { en: '10/2026 – Present', de: '10/2026 – heute' },
    role: { en: 'Fulfilment Centre Warehouse Associate', de: 'Lagermitarbeiter im Logistikzentrum' },
    company: 'Amazon ERF1',
    location: { en: 'Erfurt, Germany', de: 'Erfurt, Deutschland' },
    stats: [
      { value: { en: '~1,500', de: '~1.500' }, label: { en: 'packages per shift', de: 'Pakete pro Schicht' } },
      { value: { en: '~80', de: '~80' }, label: { en: 'associates in the team', de: 'Mitarbeitende im Team' } },
    ],
    points: {
      en: [
        'Run daily warehouse and logistics processes to meet shift targets and process packages on time.',
        'Follow SOPs and health, safety and security procedures to keep operations safe.',
        'Work with colleagues and shift leadership to keep workflows efficient and solve operational issues.',
      ],
      de: [
        'Tägliche Lager- und Logistikprozesse ausführen, um Schichtziele zu erreichen und Pakete pünktlich zu bearbeiten.',
        'Standardarbeitsanweisungen sowie Gesundheits-, Arbeitsschutz- und Sicherheitsvorgaben einhalten.',
        'Mit Kollegen und Schichtleitung zusammenarbeiten, um Abläufe effizient zu halten und Probleme zu lösen.',
      ],
    },
    tags: ['Operations', 'Safety', 'Quality', 'Teamwork'],
  },
  {
    id: 'platzdasch',
    period: { en: '01/2024 – 12/2024', de: '01/2024 – 12/2024' },
    role: { en: 'Full-stack Developer', de: 'Full-Stack-Entwickler' },
    company: 'Platzdasch netConsult GmbH',
    location: { en: 'Eisenach, Germany', de: 'Eisenach, Deutschland' },
    stats: [{ value: { en: '40%', de: '40 %' }, label: { en: 'better system performance', de: 'bessere Systemleistung' } }],
    points: {
      en: [
        'Coordinated small project teams, assigned responsibilities, prioritised tasks and tracked progress.',
        'Analysed technical performance, found inefficiencies and developed solutions for them.',
        'Kept team members and stakeholders informed about updates, milestones and deadlines.',
      ],
      de: [
        'Kleine Projektteams koordiniert, Aufgaben verteilt und priorisiert sowie den Fortschritt verfolgt.',
        'Die technische Leistung analysiert, Schwachstellen gefunden und Lösungen dafür entwickelt.',
        'Team und Stakeholder über Neuigkeiten, Meilensteine und Termine informiert.',
      ],
    },
    tags: ['Full-stack', 'Performance', 'Project coordination'],
  },
  {
    id: 'amazon-dth1',
    period: { en: 'Peak 2023', de: 'Peak 2023' },
    role: { en: 'Sortation Associate', de: 'Sortiermitarbeiter' },
    company: 'Amazon DTH1',
    location: { en: 'Erfurt, Germany', de: 'Erfurt, Deutschland' },
    stats: [{ value: { en: '10', de: '10' }, label: { en: 'new associates trained', de: 'neue Mitarbeitende geschult' } }],
    points: {
      en: [
        'Sorted, labelled and stored packages in a high-volume environment during peak demand.',
        'Trained new associates on SOPs, workplace safety, quality procedures and workflows.',
        'Supported task organisation and teamwork to stay efficient during peak shifts.',
      ],
      de: [
        'Pakete während der Hochsaison bei hohem Aufkommen sortiert, etikettiert und eingelagert.',
        'Neue Mitarbeitende in Arbeitsanweisungen, Arbeitssicherheit, Qualität und Abläufen geschult.',
        'Aufgabenorganisation und Teamarbeit unterstützt, um in Peak-Schichten effizient zu bleiben.',
      ],
    },
    tags: ['Sortation', 'Training', 'Logistics'],
  },
];

export default experiences;
