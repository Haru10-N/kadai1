import React from "react";
import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#222", // 背景色
        color: "#fff", // 文字色
        textAlign: "center",
        py: 4, // paddingY = 上下の余白
        mt: 4, // marginTop = 上の余白
        width: "100vw",
        position: "relative",
        left: "50%", // ← 親要素の中央基準で調整
        right: "50%",
        marginLeft: "-50vw", // ← 中央からはみ出す分を補正
        marginRight: "-50vw",
      }}
    >
      <Typography variant="body2">
        © 2025 404 Stickers Inc. All rights reserved.
      </Typography>
    </Box>
  );
}
