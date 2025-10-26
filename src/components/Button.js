import * as React from "react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

export default function BasicButtons() {
  return (
    <Box
      sx={{
        display: "flex", // フレックスボックスレイアウト
        justifyContent: "center", // 横方向の中央
        alignItems: "center", // 縦方向の中央
      }}
    >
      <Stack spacing={2} direction="row">
        <Button variant="text">Text</Button>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
      </Stack>
    </Box>
  );
}
