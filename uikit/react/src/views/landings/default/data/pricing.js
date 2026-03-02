export const pricing = {
  heading: 'Engagement Models',
  caption: 'Choose the collaboration style that fits your goals and timeline.',
  features: [
    { id: 1, label: 'Workflow discovery and bottleneck mapping' },
    { id: 2, label: 'Use case prioritization and success metrics' },
    { id: 3, label: 'Pilot roadmap and architecture' },
    { id: 4, label: 'Agent/tool/MCP design' },
    { id: 5, label: 'Data extraction and structuring' },
    { id: 6, label: 'Voice or conversational layers' },
    { id: 7, label: 'QA and validation systems' },
    { id: 8, label: 'Insight and reporting outputs' },
    { id: 9, label: 'Deployment support' },
    { id: 10, label: 'Iteration and scale planning' }
  ],
  plans: [
    {
      title: 'Strategy Sprint',
      price: 0,
      active: false,
      featureTitle: 'Features',
      content: 'Custom scope and quote available',
      contentLink: { children: 'Contact us', href: '/contact' },
      exploreLink: { children: 'Start a Sprint', href: '/contact' },
      featuresID: [1, 2, 3, 4]
    },
    {
      title: 'Build Partnership',
      active: true,
      price: 0,
      featureTitle: 'Features',
      content: 'Full implementation and platform support',
      contentLink: { children: 'Talk to us', href: '/contact' },
      exploreLink: { children: 'Discuss a Build', href: '/contact' },
      featuresID: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    }
  ]
};
