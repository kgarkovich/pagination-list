'use client';

import React from 'react';
import { Pagination, Stack } from '@mui/material';
import { List } from 'react-window';

import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { useGetCardsQuery } from '../../api';
import { setPage } from '../../store/slices';
import { Card } from './Card';
import { Loader } from '../../components';
import { ICard } from '../../types';
import { StyledCardSList } from './styles';

interface RowProps {
  items: ICard[];
}

export const CardsList = () => {
  const { page, pageSize } = useAppSelector((state) => state.pagination);
  const { data, error, isLoading } = useGetCardsQuery({ page, pageSize })
  const dispatch = useAppDispatch();

  if (isLoading) return <Loader />;
  if (error) return <div>Error</div>;
  if (!data || data.data.length === 0) return <div>No cards found</div>;

  const items: ICard[] = data.data;
  const totalPages = data ? Math.ceil(data.meta.count / data.meta.itemsPerPage) : 0;

  function RowComponent({ index, items, style }: { index: number; items: ICard[]; style: React.CSSProperties }) {
    const item = items[index];

    return (
      <div style={{ ...style, display: 'flex', justifyContent: 'center' }}>
        <Card data={item} />
      </div>
    );
  }

  const getItemSize = (index: number, rowProps?: RowProps) => {
    const items = rowProps?.items ?? [];
    const card = items[index];
    if (!card) return 200;

    return card.imgUrl ? 500 : 200;
  };

  return (
    <StyledCardSList>
      <List<RowProps>
        rowComponent={RowComponent}
        rowCount={items.length}
        rowHeight={getItemSize}
        rowProps={{ items }}
      />
      <Stack spacing={2} alignItems="center" mt={2} mb={8}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, value) => dispatch(setPage(value))}
          color="primary"
          variant="outlined"
        />
      </Stack>
    </StyledCardSList>
  );
};
