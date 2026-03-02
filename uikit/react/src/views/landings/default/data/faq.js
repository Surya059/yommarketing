export const faq = {
  heading: 'Frequently Asked Questions',
  caption: 'Answers to common questions about how we work.',
  defaultExpanded: 'panel0',
  faqList: [
    {
      question: 'What kinds of AI projects do you take on?',
      answer:
        'We focus on workflow automation, agentic systems, document intelligence, voice bots, and insight/reporting automation tied to real business outcomes.',
      category: 'General'
    },
    {
      question: 'Do you only build custom solutions?',
      answer: 'We build both custom systems and reusable platforms that can be configured across clients and workflows.',
      category: 'General'
    },
    {
      question: 'How do you start an engagement?',
      answer: 'Most engagements begin with workflow discovery and a scoped pilot with clear success criteria.',
      category: 'Engagement'
    },
    {
      question: 'How long does a pilot typically take?',
      answer: 'For focused use cases, pilots are usually 3–6 weeks depending on complexity and data readiness.',
      category: 'Engagement'
    },
    {
      question: 'Can you work with our existing systems?',
      answer: 'Yes. We design tool and MCP integrations around the systems you already use.',
      category: 'Engagement'
    },
    {
      question: 'How do you handle data privacy and governance?',
      answer:
        'We apply least-privilege access, define clear data boundaries, and design human-in-the-loop controls when needed.',
      category: 'Security'
    },
    {
      question: 'Do you offer ongoing support?',
      answer: 'Yes. We offer ongoing optimization and platform evolution once the core system is deployed.',
      category: 'Engagement'
    },
    {
      question: 'Can you help us position AI value to our clients?',
      answer: 'Yes. We support reporting and messaging that makes AI outcomes clear and actionable for stakeholders.',
      category: 'General'
    }
  ],
  getInTouch: {
    link: { children: 'Get in Touch', href: '/contact' }
  },
  categories: ['General', 'Engagement', 'Security'],
  activeCategory: 'General'
};
