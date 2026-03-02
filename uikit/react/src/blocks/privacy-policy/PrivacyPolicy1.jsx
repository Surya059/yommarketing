'use client';
import { useEffect, useState } from 'react';

// @mui
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// @project
import ContainerWrapper from '@/components/ContainerWrapper';
import { SECTION_COMMON_PY } from '@/utils/constant';

// Helper functions for scrollspy
const clamp = (value) => Math.max(0, value);
const isBetween = (value, floor, ceil) => value >= floor && value <= ceil;

/***************************  HOOKS - SCROLLSPY  ***************************/

function useScrollspy(ids, offset = 0) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const listener = () => {
      const scroll = window.scrollY;

      const position = ids
        .map((id) => {
          const element = document.getElementById(id);
          if (!element) return { id, top: -1, bottom: -1 };

          const rect = element.getBoundingClientRect();
          const top = clamp(rect.top + scroll - offset);
          const bottom = clamp(rect.bottom + scroll - offset);

          return { id, top, bottom };
        })
        .find(({ top, bottom }) => isBetween(scroll, top, bottom));

      setActiveId(position?.id || '');
    };

    window.addEventListener('scroll', listener);
    window.addEventListener('resize', listener);
    listener(); // Initial call to set the activeId

    return () => {
      window.removeEventListener('scroll', listener);
      window.removeEventListener('resize', listener);
    };
  }, [ids, offset]);

  return activeId;
}

/***************************  PRIVACY POLICY - DATA  ***************************/

const menuItems = [
  {
    id: 'introduction',
    heading: 'Introduction',
    caption:
      'This Privacy Policy explains how YOM Solutions collects, uses, and protects information from visitors and clients when using our website or services.'
  },
  {
    id: 'information-we-collect',
    heading: 'Information We Collect',
    caption:
      'We may collect contact information, project details you submit, and basic usage data (such as pages visited and form submissions).'
  },
  {
    id: 'how-we-use',
    heading: 'How We Use Information',
    caption:
      'We use information to respond to inquiries, deliver services, improve workflows, and communicate updates related to your engagement.'
  },
  {
    id: 'sharing',
    heading: 'Sharing & Service Providers',
    caption:
      'We do not sell personal information. We may share data with trusted service providers who assist with hosting, analytics, or operational support.'
  },
  {
    id: 'data-security',
    heading: 'Data Security',
    caption:
      'We use reasonable administrative and technical safeguards to protect information against unauthorized access, alteration, or disclosure.'
  },
  {
    id: 'data-retention',
    heading: 'Data Retention',
    caption:
      'We retain information only as long as needed to fulfill the purposes described here or to comply with legal obligations.'
  },
  {
    id: 'your-rights',
    heading: 'Your Rights',
    caption:
      'You may request access, correction, or deletion of your information. We will respond within a reasonable timeframe.'
  },
  {
    id: 'cookies-analytics',
    heading: 'Cookies & Analytics',
    caption:
      'We may use cookies or similar technologies to understand site usage and improve performance. You can adjust your browser settings to manage cookies.'
  },
  {
    id: 'contact',
    heading: 'Contact',
    caption:
      'Questions about this policy can be sent to info@yomsolutions.com. Mailing addresses: 2114 N Flamingo Road #649, Pembroke Pines, FL 33028 and 2111 N Commerce Parkway, Weston, FL 33326.'
  }
];

/***************************  PRIVACY POLICY - 1 ***************************/

/**
 *
 * Demos:
 * - [PrivacyPolicy1](https://www.saasable.io/blocks/privacy-policy/privacy-policy1)
 */

export default function PrivacyPolicy1() {
  const ids = menuItems.map((item) => item.id);

  // Adjust offset as per header height
  const activeId = useScrollspy(ids, 60);
  const [selectedID, setSelectedID] = useState(activeId);

  useEffect(() => {
    if (activeId) {
      setSelectedID(activeId);
    }
  }, [activeId]);

  return (
    <ContainerWrapper sx={{ py: SECTION_COMMON_PY }}>
      <Grid container spacing={{ xs: 2, md: 3 }}>
        <Grid size={{ xs: 12, sm: 4, md: 3 }}>
          <List component="div" sx={{ position: 'sticky', top: 20 }} disablePadding>
            {menuItems.map((item, index) => (
              <ListItemButton
                key={index}
                href={`#${item.id}`}
                sx={{
                  py: 1.25,
                  px: 1.5,
                  borderRadius: 3,
                  mb: 0.75,
                  ...(selectedID === item.id && { color: 'primary.main', bgcolor: 'grey.100' }),
                  '&:hover': { bgcolor: 'grey.50' }
                }}
                onClick={() => setSelectedID(item.id)}
              >
                <ListItemText primary={item.heading} slotProps={{ primary: { variant: 'subtitle1' } }} sx={{ my: 0 }} />
              </ListItemButton>
            ))}
          </List>
          <Divider sx={{ display: { xs: 'block', sm: 'none' } }} />
        </Grid>
        <Grid size={{ xs: 12, sm: 8, md: 9 }}>
          {menuItems.map((item, index) => (
            <Stack
              key={index}
              id={item.id}
              sx={{ py: { xs: 1, sm: 1.5, md: 3 }, px: { md: 3 }, gap: 1, '&:first-of-type': { pt: { sm: 0 } } }}
            >
              <Typography variant="h4">{item.heading}</Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                {item.caption}
              </Typography>
            </Stack>
          ))}
        </Grid>
      </Grid>
    </ContainerWrapper>
  );
}
