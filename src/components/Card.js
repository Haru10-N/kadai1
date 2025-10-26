import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions"; // ← 追加！
import Button from "@mui/material/Button"; // ← 追加！

export default function ActionAreaCard({ image, title, description }) {
  return (
    <Card
      sx={{
        width: 300,
        height: 350,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <CardActionArea>
        <CardMedia
          component="img"
          height="200"
          image={image}
          alt={title || "card image"}
          sx={{ objectFit: "cover" }}
        />
        <CardContent>
          <Typography gutterBottom variant="h6" component="div">
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {description}
          </Typography>
        </CardContent>
      </CardActionArea>

      {/* ✅ ボタンを下部に追加 */}
      <CardActions sx={{ justifyContent: "center" }}>
        <Button size="small" color="primary" variant="contained">
          ADD CART
        </Button>
      </CardActions>
    </Card>
  );
}
