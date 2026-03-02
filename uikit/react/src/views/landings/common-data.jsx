// @mui
import Button from '@mui/material/Button';
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// @project
import branding from '@/branding.json';
import { MegaMenuType } from '@/enum';

const linkProps = { target: '_blank', rel: 'noopener noreferrer' };

/***************************  MEGAMENU 4 - FOOTER  ***************************/

function FooterData() {
  return (
    <Stack direction={{ sm: 'row' }} sx={{ gap: 1.5, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}>
      <Stack sx={{ gap: 1 }}>
        <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
          <Typography variant="h5">AI systems built for real operations</Typography>
          <Chip
            label="Applied AI"
            size="small"
            slotProps={{ label: { sx: { pl: 1.25, pr: 1.5, py: 0.5, typography: 'caption', my: 0.2 } } }}
            sx={{ bgcolor: 'background.default', display: { xs: 'none', sm: 'inline-flex' } }}
            icon={
              <CardMedia
                component="img"
                image="/assets/images/shared/celebration.svg"
                sx={{ width: 16, height: 16, pl: 0.5 }}
                alt="celebration"
                loading="lazy"
              />
            }
          />
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          We build deployable, measurable AI workflows — not demos.
        </Typography>
      </Stack>
      <Button
        variant="contained"
        sx={{ display: { xs: 'none', sm: 'inline-flex' }, minWidth: 100, px: { xs: 2 }, py: 1.25 }}
        href="/case-studies"
      >
        Explore Case Studies
      </Button>
    </Stack>
  );
}

/***************************  NAVBAR - MEGAMENU LANDINGS  ***************************/

export const landingMegamenu = {
  id: 'solutions',
  title: 'Solutions',
  megaMenu: {
    type: MegaMenuType.MEGAMENU4,
    popperOffsetX: 195,
    toggleBtn: { children: 'Solutions' },
    menuItems: [
      {
        title: 'Agentic Workflows',
        image: '/assets/images/mega-menu/ai-light.svg',
        status: 'Core',
        link: { href: '/solutions#agentic-workflows' }
      },
      {
        title: 'Voice & Conversational AI',
        image: '/assets/images/mega-menu/hosting-light.svg',
        status: 'Core',
        link: { href: '/solutions#voice-conversational-ai' }
      },
      {
        title: 'Document Intelligence',
        image: '/assets/images/mega-menu/lms-light.svg',
        status: 'Core',
        link: { href: '/solutions#document-intelligence' }
      },
      {
        title: 'Insight & Reporting Systems',
        image: '/assets/images/mega-menu/pms-light.svg',
        status: 'Core',
        link: { href: '/solutions#insight-reporting' }
      },
      {
        title: 'AI Platforms & Tooling',
        image: '/assets/images/mega-menu/plugin-light.svg',
        status: 'Core',
        link: { href: '/solutions#ai-platforms' }
      },
      {
        title: 'Industry-Specific Automation',
        image: '/assets/images/mega-menu/hrm-light.svg',
        status: 'Core',
        link: { href: '/solutions#industry-automation' }
      }
    ],
    footerData: FooterData()
  }
};

/***************************  MEGAMENU 5 - BANNER  ***************************/

function BannerData() {
  return (
    <Stack sx={{ alignItems: 'flex-start', gap: 3, height: 1, justifyContent: 'center' }}>
      <Stack sx={{ gap: 1 }}>
        <Stack sx={{ alignItems: 'flex-start', gap: 1.5 }}>
          <Chip
            label="Applied AI Systems"
            icon={
              <CardMedia
                component="img"
                image="/assets/images/shared/celebration.svg"
                sx={{ width: 16, height: 16 }}
                alt="celebration"
                loading="lazy"
              />
            }
            size="small"
            slotProps={{ label: { sx: { px: 1.5, py: 0.5, typography: 'subtitle2' } } }}
            sx={{ bgcolor: 'background.default', '& .MuiChip-icon': { ml: 1.25 } }}
          />
          <Typography variant="h5">Make AI an operational advantage</Typography>
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          We help teams redesign workflows, integrate tools, and scale AI adoption.
        </Typography>
      </Stack>
      <Button href="/contact" variant="contained" sx={{ minWidth: 92, px: { xs: 2 }, py: 1.25 }}>
        Book a Call
      </Button>
    </Stack>
  );
}

/***************************  NAVBAR - MEGAMENU PAGES  ***************************/

export const pagesMegamenu = {
  id: 'company',
  title: 'Company',
  megaMenu: {
    type: MegaMenuType.MEGAMENU5,
    toggleBtn: { children: 'Company' },
    popperWidth: 860,
    menuItems: [
      {
        title: 'Company',
        itemsList: [
          { title: 'About', link: { href: '/about' } },
          { title: 'Platform', link: { href: '/platform' } },
          { title: 'Case Studies', link: { href: '/case-studies' } },
          { title: 'Contact', link: { href: '/contact' } }
        ]
      },
      {
        title: 'Resources',
        itemsList: [
          { title: 'Insights', link: { href: '/insights' } },
          { title: 'FAQs', link: { href: '/faq' } },
          { title: 'Privacy Policy', link: { href: '/privacy-policy' } },
          { title: 'Terms', link: { href: '/terms-condition' } }
        ]
      },
      {
        title: 'External',
        itemsList: [
          { title: 'LinkedIn', link: { href: branding.company.socialLink.linkedin, ...linkProps } },
          { title: 'GitHub', link: { href: branding.company.socialLink.github, ...linkProps } },
          { title: 'Email', link: { href: 'mailto:info@yomsolutions.com' } }
        ]
      }
    ],
    bannerData: <BannerData />
  }
};
