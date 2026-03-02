import React from "react";
import styled from "styled-components";
import { ImgProps } from "./Img.types";

const StyledImg = styled.img<{ disabled?: boolean; width?: string }>`
  width: ${(props) => props.width || "100%"};
  height: auto;
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "default")};

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Img: React.FC<ImgProps> = ({
  src,
  alt,
  width,
  disabled,
}) => {
  return (
    <StyledImg
      src={src}
      alt={alt}
      width={width}
      disabled={disabled}
    />
  );
};

export default Img;