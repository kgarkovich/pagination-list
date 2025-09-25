import { FC } from 'react';
import { CardContent, Typography, Box } from '@mui/material';

import { StyledMessageText, StyledCard } from './styles';
import { CardImage } from './CardImage';
import { ICard } from "../../types";

interface IProps {
  data: ICard;
}

export const Card: FC<IProps> = ({ data }) => {
  return (
    <StyledCard>
      {data.imgUrl && <CardImage imgUrl={data.imgUrl} title={data.title} />}
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="h6" component="h2">
            {data.title}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {new Date(data.date).toLocaleDateString()}
          </Typography>
        </Box>
        <StyledMessageText variant="caption" color="text.secondary">
          {data.message}
        </StyledMessageText>
      </CardContent>
    </StyledCard>
  );
};
