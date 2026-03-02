// @assets
const imagePrefix = '/assets/images/presentation';

export const other = {
  heading: 'Flagship Capability Areas',
  description: 'Core AI systems we’ve built and delivered across client workflows.',
  primaryBtn: { children: 'Explore All Work', href: '/case-studies' },
  sections: [
    {
      animationDelay: 0.2,
      title: 'Agentic Platforms',
      subTitle: 'Multi-agent workflows + MCP tooling',
      image: `${imagePrefix}/feature-light.svg`,
      link: '/case-studies#agentic-platform'
    },
    {
      animationDelay: 0.3,
      title: 'Voice Bot Systems',
      subTitle: 'Onboarding and operations automation',
      image: `${imagePrefix}/cta-light.svg`,
      link: '/case-studies#voice-bots'
    },
    {
      animationDelay: 0.4,
      title: 'Document Intelligence',
      subTitle: 'Anchored extraction and structuring',
      image: `${imagePrefix}/metrics-light.svg`,
      link: '/case-studies#finance-insights'
    },
    {
      animationDelay: 0.2,
      title: 'Field Data Accuracy',
      subTitle: 'Real-time validation & QC reduction',
      image: `${imagePrefix}/integration-light.svg`,
      link: '/case-studies#mystery-audit'
    },
    {
      animationDelay: 0.3,
      title: 'Insight Engines',
      subTitle: 'Summaries, trends, and actionables',
      image: `${imagePrefix}/process-light.svg`,
      link: '/case-studies#insight-engines'
    },
    {
      animationDelay: 0.4,
      title: 'Personalized Content Systems',
      subTitle: 'Agentic lesson generation',
      image: `${imagePrefix}/hero-light.svg`,
      link: '/case-studies#agentic-teacher'
    }
  ]
};

export const other3 = {
  heading: 'Join a Winning Team',
  caption: 'Be a part of a winning culture that fosters collaboration, creativity, and success in every career path',
  other: [
    {
      title: 'Product Design',
      description: 'We’re looking for a mid-level product designer to join our team.',
      chips: [
        {
          icon: 'tabler-map-pin',
          name: 'Remote'
        },
        {
          icon: 'tabler-history',
          name: 'Full-Time'
        }
      ],
      btn: { children: 'View Job', href: '#' }
    },
    {
      title: 'Front-End Developer',
      description: 'We’re looking for a mid-level product designer to join our team.',
      chips: [
        {
          icon: 'tabler-map-pin',
          name: 'Remote'
        },
        {
          icon: 'tabler-history',
          name: 'Full-Time'
        }
      ],
      btn: { children: 'View Job', href: '#' }
    },
    {
      title: 'Back-End Developer',
      description: 'We’re looking for a mid-level product designer to join our team.',
      chips: [
        {
          icon: 'tabler-map-pin',
          name: 'Remote'
        },
        {
          icon: 'tabler-history',
          name: 'Full-Time'
        }
      ],
      btn: { children: 'View Job', href: '#' }
    },
    {
      title: 'Scrum Master',
      description: 'We’re looking for a mid-level product designer to join our team.',
      chips: [
        {
          icon: 'tabler-map-pin',
          name: 'Remote'
        },
        {
          icon: 'tabler-history',
          name: 'Full-Time'
        }
      ],
      btn: { children: 'View Job', href: '#' }
    }
  ]
};
