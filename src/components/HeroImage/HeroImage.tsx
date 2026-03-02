import React from "react";
import styled from "styled-components";

interface HeroImageProps {
  backgroundImage: string;
  title: string;
  subtitle?: string;
  disabled?: boolean;
}

const HeroWrapper = styled.div<{
  $backgroundImage: string;
  $disabled?: boolean;
}>`
  width: 100%;
  height: 300px;
  background-image: url(${(props) => props.$backgroundImage});
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  color: white;
  cursor: ${(props) => (props.$disabled ? "not-allowed" : "default")};

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background-color: ${(props) =>
      props.$disabled
        ? "rgba(128,128,128,0.6)"
        : "rgba(0,0,0,0.4)"};
  }
`;

const Content = styled.div`
  position: relative;
  z-index: 1;
  text-align: center;
`;

const HeroImage: React.FC<HeroImageProps> = ({
  backgroundImage,
  title,
  subtitle,
  disabled,
}) => {
  return (
    <HeroWrapper
      $backgroundImage={backgroundImage}
      $disabled={disabled}
    >
      <Content>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </Content>
    </HeroWrapper>
  );
};

export default HeroImage;