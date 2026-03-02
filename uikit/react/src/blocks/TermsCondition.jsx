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

/***************************  TERMS CONDITION - DATA  ***************************/

const menuItems = [
  {
    id: 'acceptance-of-terms',
    heading: 'Acceptance of Terms',
    caption:
      'By accessing or using the YOM Solutions website, you agree to these Terms and Conditions. If you do not agree, please discontinue use.'
  },
  {
    id: 'services',
    heading: 'Services & Engagements',
    caption:
      'Project scopes, deliverables, timelines, and pricing are defined in written statements of work or engagement agreements.'
  },
  {
    id: 'use-of-site',
    heading: 'Use of Website',
    caption:
      'You agree to use this website for lawful purposes only and not to interfere with its security or functionality.'
  },
  {
    id: 'intellectual-property',
    heading: 'Intellectual Property',
    caption:
      'All content on this website is the property of YOM Solutions or its licensors and is protected by applicable intellectual property laws.'
  },
  {
    id: 'confidentiality',
    heading: 'Confidentiality',
    caption:
      'Any non-public information shared during discussions or engagements should be treated as confidential unless otherwise agreed in writing.'
  },
  {
    id: 'disclaimer',
    heading: 'Disclaimer',
    caption:
      'The website is provided “as is” without warranties of any kind. We do not guarantee uninterrupted or error-free operation.'
  },
  {
    id: 'limitation-of-liability',
    heading: 'Limitation of Liability',
    caption:
      'To the maximum extent permitted by law, YOM Solutions is not liable for indirect, incidental, or consequential damages arising from use of this website.'
  },
  {
    id: 'governing-law',
    heading: 'Governing Law',
    caption:
      'These terms are governed by the laws of the State of Florida, without regard to conflict of law principles.'
  },
  {
    id: 'contact',
    heading: 'Contact',
    caption:
      'For questions about these terms, email info@yomsolutions.com or write to 2114 N Flamingo Road #649, Pembroke Pines, FL 33028.'
  }
];

/***************************  SECTIONS - TERMS CONDITION  ***************************/

/**
 *
 * Demos:
 * - [Terms Condition](https://www.saasable.io/sections/terms-condition)
 */

export default function TermsConditionPage() {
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
    <ContainerWrapper sx={{ pb: SECTION_COMMON_PY }}>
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
                <ListItemText primary={item.heading} sx={{ my: 0 }} slotProps={{ primary: { variant: 'subtitle1' } }} />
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
