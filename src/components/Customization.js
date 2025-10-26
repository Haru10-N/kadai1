import * as React from "react";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: "0 4px",
  },
}));

export default function CustomizedBadges() {
  return (
    <div
      style={{
        position: "fixed", // 固定表示
        top: 16, // 画面上からの距離（px）
        right: 16, // 画面右からの距離（px）
        zIndex: 1000, // 他の要素より前面に表示
      }}
    >
      <IconButton aria-label="cart">
        <StyledBadge badgeContent={1} color="secondary">
          <ShoppingCartIcon />
        </StyledBadge>
      </IconButton>
    </div>
  );
}
