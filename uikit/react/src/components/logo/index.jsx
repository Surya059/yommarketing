'use client';
import PropTypes from 'prop-types';

// @next
import NextLink from 'next/link';

// @mui
import { useTheme } from '@mui/material/styles';
import ButtonBase from '@mui/material/ButtonBase';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// @project
import { generateFocusVisibleStyles } from '@/utils/CommonFocusStyle';
import LogoMain from './LogoMain';
import LogoIcon from './LogoIcon';
import branding from '@/branding.json';

/***************************  MAIN - LOGO  ***************************/

export default function LogoSection({ isIcon, sx, to }) {
  const theme = useTheme();
  const palette = theme?.vars ? theme.vars.palette : theme.palette;

  return (
    <NextLink href={!to ? process.env.NEXT_PUBLIC_BASE_NAME || '/' : to} passHref style={{ textDecoration: 'none' }}>
      <ButtonBase
        disableRipple
        sx={{
          ...sx,
          display: 'block',
          textDecoration: 'none',
          '&:focus-visible': generateFocusVisibleStyles(palette.primary.main)
        }}
        aria-label="logo"
      >
        {isIcon ? (
          <LogoIcon />
        ) : (
          <Stack direction="row" sx={{ alignItems: 'center', gap: 1, textDecoration: 'none' }}>
            <LogoMain />
            <Typography
              variant="h6"
              component="span"
              sx={{
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: 0.3,
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                background: 'linear-gradient(135deg, #007196 0%, #6CB0CD 35%, #96B4C0 55%, #6CB0CD 75%, #007196 100%)',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                textShadow: '0 1px 0 rgba(0, 113, 150, 0.15)'
              }}
            >
              {branding.brandName}
            </Typography>
          </Stack>
        )}
      </ButtonBase>
    </NextLink>
  );
}

LogoSection.propTypes = { isIcon: PropTypes.bool, sx: PropTypes.any, to: PropTypes.string };
