// @mui
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
export const hero = {
  chip: {
    label: (
      <>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          Applied AI Systems
        </Typography>
        <Chip
          label={
            <Typography variant="caption" sx={{ color: 'primary.main' }}>
              Workflow-First
            </Typography>
          }
          sx={{ height: 24, bgcolor: 'primary.lighter', mr: -1, ml: 0.75, '& .MuiChip-label': { px: 1.25 } }}
          icon={
            <CardMedia
              component="img"
              image="/assets/images/shared/celebration.svg"
              sx={{ width: 16, height: 16 }}
              alt="celebration"
              loading="lazy"
            />
          }
        />
      </>
    )
  },
  headLine: 'We build AI systems that make businesses faster, smarter, and harder to replace.',
  captionLine:
    'Agentic workflows, voice automation, document intelligence, and insight engines that transform operational processes into measurable outcomes.',
  primaryBtn: { children: 'Explore Our Work', href: '/case-studies' },
  videoSrc: '/assets/videos/hero-workflow-demo.mp4',
  videoThumbnail: '/assets/videos/thumbnails/hero-thumbnail.png',
  listData: [
    { image: '/assets/images/shared/next-js.svg', title: 'Agentic Workflows' },
    { image: '/assets/images/shared/material-ui.svg', title: 'AI Platforms' },
    { image: '/assets/images/shared/figma.svg', title: 'Voice & Conversational AI' },
    { image: '/assets/images/shared/javascript.svg', title: 'Document Intelligence' },
    { image: '/assets/images/shared/jwt.svg', title: 'Insight Engines' },
    { image: '/assets/images/shared/m3.svg', title: 'Tooling & MCP Integration' },
    { image: '/assets/images/shared/react.svg', title: 'Workflow Automation' }
  ]
};
