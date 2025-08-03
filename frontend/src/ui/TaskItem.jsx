import { useState } from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

const API_URL = import.meta.env.VITE_API_URL;

const TaskItem = ({ task }) => {
  const documents = task.documents || [];

  return (
    <Card sx={{ marginBottom: 2 }}>
      <CardContent
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { md: "center" },
          gap: 2,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { md: "center" },
              gap: { xs: 0.5, md: 2 },
            }}
          >
            <Typography variant="h6">{task.title}</Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Status: {task.status}
            </Typography>
          </Box>
          <Typography variant="body2">{task.description}</Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 1,
            maxWidth: 220,
            overflowX: documents.length > 2 ? "auto" : "visible",
            paddingBottom: documents.length > 2 ? "4px" : 0,
          }}
        >
          {documents.map((doc, i) => (
            <ImageWithSpinner
              key={i}
              src={`${API_URL}${doc.thumbnail_url}` || doc.original_url}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default TaskItem;

const ImageWithSpinner = ({ src }) => {
  const [loading, setLoading] = useState(true);

  return (
    <Box sx={{ position: "relative", width: 100, height: 100 }}>
      {loading && (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#f5f5f5",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        >
          <img
            src="/spinner.gif"
            alt="Loading..."
            style={{ width: "30px", height: "30px" }}
          />
        </Box>
      )}
      <img
        src={src}
        alt="thumbnail"
        width={100}
        height={100}
        style={{
          borderRadius: "4px",
          border: "1px solid #ccc",
          display: loading ? "none" : "block",
        }}
        onLoad={() => setLoading(false)}
        onError={() => setLoading(false)}
      />
    </Box>
  );
};
