import * as React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

export default function BasicPagination() {
  return (
    <Stack
      spacing={2}
      alignItems="center" // ← 横方向の中央寄せ
      mt={4} // ← 上に余白（任意）
      sx={{
        backgroundColor: "#808080", // ← 背景色
        padding: "10px", // 余白を少し
        borderRadius: "12px", // 角を丸く（任意）
        width: "fit-content",
        mx: "auto",
      }}
    >
      <Pagination count={10} color="primary" />
    </Stack>
  );
}
