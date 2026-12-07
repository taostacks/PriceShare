import React from "react";

function BrandLogo({ size = 48, style = {} }) {
  return (
    <img
      src={`${process.env.PUBLIC_URL}/9jaPriceShare-192.png`}
      alt="9jaPriceShare"
      style={{
        display: "block",
        width: size,
        height: size,
        objectFit: "contain",
        flexShrink: 0,
        ...style,
      }}
    />
  );
}

export default BrandLogo;
