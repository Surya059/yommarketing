// @project
import { landingMegamenu, pagesMegamenu } from '../../common-data';
import SvgIcon from '@/components/SvgIcon';

/***************************  DEFAULT - NAVBAR  ***************************/

export const navbar = {
  customization: true,
  secondaryBtn: {
    children: <SvgIcon name="tabler-brand-linkedin" color="primary.main" size={18} />,
    href: 'https://www.linkedin.com/company/yom-solutions',
    target: '_blank',
    rel: 'noopener noreferrer',
    sx: { minWidth: 40, width: 40, height: 40, p: 0 }
  },
  primaryBtn: { children: 'Book a Discovery Call', href: '/contact' },
  navItems: [
    { id: 'home', title: 'Home', link: '/' },
    landingMegamenu,
    { id: 'case-studies', title: 'Case Studies', link: '/case-studies' },
    { id: 'platform', title: 'Platform', link: '/platform' },
    pagesMegamenu,
    { id: 'contact', title: 'Contact', link: '/contact' }
  ]
};
