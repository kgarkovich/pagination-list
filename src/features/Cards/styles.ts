import { Typography, Card } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledMessageText = styled(Typography)({
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

export const StyledImageContainer = styled('div')({
  position: 'relative',
	width: '100%',
	height: 450,
});

export const StyledCard = styled(Card)({
  width: 800,
	margin: '16px 0',
	display: 'flex',
	flexDirection: 'column',
});

export const StyledCardSList = styled('div')({
	display: 'flex',
	flexDirection: 'column',
});
