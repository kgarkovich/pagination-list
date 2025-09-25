import { FC, useState } from 'react';
import Image from 'next/image';

import { StyledImageContainer } from './styles';
import { Loader } from '../../components';

interface IProps {
  imgUrl: string;
  title: string;
}

export const CardImage: FC<IProps> = ({ imgUrl, title }) => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <StyledImageContainer>
      {!imgLoaded && <Loader />}
      <Image
        src={imgUrl}
        alt={title}
        fill
        style={{ objectFit: 'cover' }}
        onLoad={() => setImgLoaded(true)}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </StyledImageContainer>
  );
};
