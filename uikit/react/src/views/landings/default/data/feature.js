// @project
import branding from '@/branding.json';
import { IconType } from '@/enum';
import { SECTION_PATH, BUY_NOW_URL, ADMIN_PATH, DOCS_URL } from '@/path';

const linkProps = { target: '_blank', rel: 'noopener noreferrer' };

export const feature2 = {
  heading: 'Culture of Innovation',
  caption:
    'Join a team that embraces forward-thinking ideas, fosters innovation, and cultivates an environment where your creativity can flourish.',
  features: [
    {
      icon: { name: 'tabler-users', type: IconType.STROKE, color: 'grey.900', stroke: 1 },
      title: 'Teamwork',
      content: 'We embrace varied perspectives and backgrounds, creating an inclusive environment.'
    },
    {
      icon: { name: 'tabler-star', type: IconType.STROKE, color: 'grey.900', stroke: 1 },
      title: 'Inclusivity',
      content: 'We embrace varied perspectives and backgrounds, creating an inclusive environment.'
    },
    {
      icon: { name: 'tabler-chart-histogram', type: IconType.STROKE, color: 'grey.900', stroke: 1 },
      title: 'Growth',
      content: 'Our culture prioritizes continuous learning, encouraging personal and professional development. '
    }
  ]
};

export const feature5 = {
  heading: 'Beyond the 9-to-5',
  caption: 'Our benefits go beyond the standard, ensuring your life outside of work is just as fulfilling.',
  image1: '/assets/images/graphics/ai/graphics3-light.svg',
  image2: '/assets/images/graphics/ai/graphics2-light.svg',
  features: [
    {
      icon: 'tabler-coin',
      title: 'Compensation',
      content: 'Enjoy a competitive salary that recognizes your skills and contributions.'
    },
    {
      icon: 'tabler-health-recognition',
      title: 'Healthcare',
      content: "Access to a comprehensive healthcare plan, ensuring you and your family's well-being."
    }
  ],
  features2: [
    {
      icon: 'tabler-briefcase',
      title: 'Automated Scaling',
      content: 'Embrace a flexible work environment, allowing you to balance work.'
    },
    {
      icon: 'tabler-users',
      title: 'Real-Time',
      content: 'Support your family commitments with family-friendly policies and benefits.'
    }
  ],
  profileGroups: {
    avatarGroups: [
      { avatar: '/assets/images/user/avatar1.png' },
      { avatar: '/assets/images/user/avatar2.png' },
      { avatar: '/assets/images/user/avatar3.png' },
      { avatar: '/assets/images/user/avatar4.png' },
      { avatar: '/assets/images/user/avatar5.png' }
    ],
    review: '10k+ Reviews (4.5 out of 5)'
  },
  content: 'Explore diverse career paths within the company through our internal mobility programs.',
  actionBtn: { children: 'Explore all Features', href: '#' }
};

export const feature20 = {
  heading: 'What We Build for Operational AI',
  caption: 'Systems that move you from experimentation to repeatable business value.',
  actionBtn: { children: 'Start a Pilot', href: '/contact' },
  secondaryBtn: { children: 'View Case Studies', href: '/case-studies' },
  features: [
    {
      icon: 'tabler-route',
      title: 'Agentic Workflow Orchestration',
      content: 'Multi-step pipelines with tool access, validation, and handoffs.'
    },
    {
      icon: 'tabler-stack-2',
      title: 'Platformized AI Capabilities',
      content: 'Reusable systems configurable across clients and teams.'
    },
    {
      icon: 'tabler-microphone',
      title: 'Voice & Chat Automation',
      content: 'Domain-adaptive assistants for onboarding and operations.'
    },
    {
      icon: 'tabler-file-analytics',
      title: 'Document Intelligence',
      content: 'Anchored extraction, structuring, and normalization of messy data.'
    },
    {
      icon: 'tabler-chart-histogram',
      title: 'Insight Generation',
      content: 'Actionable summaries, trends, and decision-ready reporting.'
    },
    {
      icon: 'tabler-shield-check',
      title: 'Real-Time Quality Controls',
      content: 'Data validation, contradiction detection, and compliance gates.'
    }
  ]
};

export const feature21 = {
  heading: 'How We Deliver AI That Works in Production',
  caption: 'Practical execution, measurable outcomes, and systems that scale beyond the first use case.',
  image: '/assets/images/graphics/ai/desktop1-light.svg',
  primaryBtn: { children: 'See Our Process', href: '/about' },
  secondaryBtn: { children: 'Book a Call', href: '/contact' },
  features: [
    {
      animationDelay: 0.1,
      icon: 'tabler-map-search',
      title: 'Workflow-first discovery'
    },
    {
      animationDelay: 0.2,
      icon: 'tabler-route',
      title: 'Agentic orchestration design'
    },
    {
      animationDelay: 0.3,
      icon: 'tabler-plug-connected',
      title: 'Domain tool and MCP integration'
    },
    {
      animationDelay: 0.4,
      icon: 'tabler-shield-check',
      title: 'Real-time validation layers'
    },
    {
      animationDelay: 0.1,
      icon: 'tabler-database',
      title: 'Structured data pipelines'
    },
    {
      animationDelay: 0.2,
      icon: 'tabler-report-analytics',
      title: 'Insight generation and reporting'
    },
    {
      animationDelay: 0.3,
      icon: 'tabler-rocket',
      title: 'Pilot-to-production roadmap'
    },
    {
      animationDelay: 0.4,
      icon: 'tabler-layers-subtract',
      title: 'Reusable platform architecture'
    }
  ]
};

export const feature = {
  heading: `What’s Inside of ${branding.brandName} Plus Version`,
  features: [
    {
      image: '/assets/images/shared/react.svg',
      title: 'CRA JavaScript',
      content: 'Ensure accessibility with WCAG compliant design for browsing.'
    },
    {
      image: '/assets/images/shared/next-js.svg',
      title: 'Next.js JavaScript',
      content: 'Tailor typography for optimal readability across all screen sizes.'
    },
    {
      image: '/assets/images/shared/react.svg',
      title: 'CRA TypeScript',
      content: 'Customize Material 3 design MUI components for enhanced aesthetics.'
    },
    {
      image: '/assets/images/shared/next-js.svg',
      title: 'Next.js TypeScript',
      content: 'Adjust content layout for visual coherence on various screen sizes.'
    },
    {
      image: '/assets/images/shared/figma.svg',
      title: 'Figma ',
      content: 'Boost visibility with SEO-friendly features for better search rankings.'
    },
    {
      title: 'Check Out Our Pricing Plan',
      content: 'Choose the plan that aligns with your SaaS product requirements.',
      actionBtn: { children: 'Pricing Plan', href: BUY_NOW_URL, ...linkProps }
    }
  ]
};

export const feature7 = {
  heading: 'Real-Time Performance Insights',
  caption: 'Gain a competitive edge with real-time performance monitoring.',
  testimonials: [
    {
      image: '/assets/images/graphics/ai/graphics6-light.svg',
      features: [
        {
          icon: 'tabler-star',
          title: 'Core Value',
          content: 'Unlock growth potential through continuous monitoring, enabling proactive strategies in a competitive landscape.'
        }
      ]
    },
    {
      image: '/assets/images/graphics/ai/graphics8-light.svg',
      features: [
        {
          icon: 'tabler-route',
          title: 'Multi-Cloud Orchestration',
          content: 'Enhances flexibility and resilience in a multi-cloud environment.'
        }
      ]
    },
    {
      image: '/assets/images/graphics/ai/graphics3-light.svg',
      features: [
        {
          icon: 'tabler-history',
          title: 'Story',
          content: 'Real-time performance insights empower teams to respond swiftly, optimizing operations and driving growth.'
        }
      ]
    }
  ],
  breadcrumbs: [{ title: 'Core Value' }, { title: 'Culture' }, { title: 'Story' }]
};

export const feature23 = {
  heading: 'Culture of Innovation',
  caption:
    'Join a team that embraces forward-thinking ideas, fosters innovation, and cultivates an environment where your creativity can flourish.',
  heading2: 'Growth',
  caption2: 'Our culture prioritizes continuous learning, encouraging personal and professional development. ',
  image: '/assets/images/graphics/default/feature23-light.png',
  primaryBtn: { children: 'Join  Our Team', href: '#' },

  features: [
    {
      icon: 'tabler-users',
      title: 'Teamwork',
      content: 'We embrace varied perspectives and backgrounds, creating an inclusive environment.'
    },
    {
      icon: 'tabler-star',
      title: 'Inclusivity',
      content: 'We embrace varied perspectives and backgrounds, creating an inclusive environment.'
    }
  ]
};

export const feature18 = {
  heading: 'Applied AI Use Cases We’ve Delivered',
  caption: 'Proof that our work goes beyond demos into real operational systems.',
  topics: [
    {
      icon: 'tabler-sparkles',
      title: 'Agentic Development Platform',
      title2: 'Multi-Agent Workflow Orchestration',
      description: 'A configurable platform to define workflows, tools, and MCPs for client-specific automation.',
      image: '/assets/images/graphics/ai/graphics19-light.svg',
      list: [
        { primary: 'Workflow definition' },
        { primary: 'Tool/MCP integration' },
        { primary: 'Agent handoffs' },
        { primary: 'Reusable deployment model' }
      ],
      actionBtn: { children: 'View Case Study', href: '/case-studies#agentic-platform' },
      actionBtn2: { children: 'Talk to Us', href: '/contact' }
    },
    {
      icon: 'tabler-palette',
      title: 'Voice Bot Platform',
      title2: 'Domain-Adaptive Voice Automation',
      description: 'A reusable voice bot system for onboarding, intake, and process guidance across industries.',
      image: '/assets/images/graphics/ai/graphics12-light.svg',
      list: [
        { primary: 'Onboarding flows' },
        { primary: 'Structured intake' },
        { primary: 'SOP guidance' },
        { primary: 'Multi-domain configuration' }
      ],
      actionBtn: { children: 'View Case Study', href: '/case-studies#voice-bots' },
      actionBtn2: { children: 'Talk to Us', href: '/contact' }
    },
    {
      icon: 'tabler-file-analytics',
      title: 'Finance Insight Extractor',
      title2: 'Statement-to-Insight Intelligence',
      description: 'Anchored extraction + LLM structuring for recurring spend, inflow/outflow, and cycles.',
      image: '/assets/images/graphics/ai/graphics15-light.svg',
      list: [
        { primary: 'Anchor extraction' },
        { primary: 'Structured transactions' },
        { primary: 'Recurring detection' },
        { primary: 'Visual dashboards' }
      ],
      actionBtn: { children: 'View Case Study', href: '/case-studies#finance-insights' },
      actionBtn2: { children: 'Talk to Us', href: '/contact' }
    },
    {
      icon: 'tabler-map-pin',
      title: 'Mystery Audit Transformation',
      title2: 'Real-Time Data Accuracy & QC Reduction',
      description: 'AI-driven validation for field data, images, and adaptive survey flows.',
      image: '/assets/images/graphics/ai/graphics20-light.svg',
      list: [
        { primary: 'Image validation' },
        { primary: 'Geo-gating' },
        { primary: 'Dynamic surveys' },
        { primary: 'Contradiction detection' }
      ],
      actionBtn: { children: 'View Case Study', href: '/case-studies#mystery-audit' },
      actionBtn2: { children: 'Talk to Us', href: '/contact' }
    }
  ]
};
