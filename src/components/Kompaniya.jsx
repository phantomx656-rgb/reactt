import React from "react";
import { Box, Typography } from "@mui/material";
import img from '../assets/IMG (1).png'

export default function Kompaniya() {
  return (
    <Box sx={{ position: "relative", bgcolor: "#fff", overflow: "hidden" }}>
      <Box
        sx={{
          position: "absolute",
          top: -60,
          right: -200,
          width: 420,
          height: 560,
          border: "1px solid green",
          borderRadius: "60%",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -120,
          right: -120,
          width: 420,
          height: 260,
          border: "1px solid blue",
          borderRadius: "50%",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: 100,
          right: 110,
          width: 10,
          height: 10,
          borderRadius: "50%",
          border: "2px solid #00a99d",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: 40,
          right: 190,
          width: 10,
          height: 10,
          borderRadius: "50%",
          border: "2px solid #00a99d",
        }}
      />

      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          position: "relative",
          zIndex: 1,
          maxWidth: 1000,
          mx: "auto",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          py: 10,
          px: 3,
        }}
      >
        <Box sx={{ position: "relative", width: 420 }}>
         
          <img src={img} alt="" style={{ position: "relative", width: "100%", display: "block" }} />
        </Box>

        <Box sx={{ width: 400 }}>
          <Typography sx={{ fontSize: 30, fontWeight: 700, color: "#3a3a3a", mb: 1.5 }}>
            О нашей компании
          </Typography>
          <Typography sx={{ fontSize: 12, color: "#888", lineHeight: 1.4, mb: 3 }}>
            методы, направленные на избавление наркозависимого от физической и психологической тяги к
            наркотикам, а также на уменьшение методы, направленные на избавление наркозависимого от
            физической и психологической тяги к наркотикам, а также на уменьшение методы, направленные
            на избавление наркозависимого от физической и психологической тяги к наркотикам, а также на
            уменьшение
          </Typography>
          <Box
            sx={{
              display: "inline-block",
              bgcolor: "green",
              color: "white",
              fontSize: 13,
              fontWeight: 500,
              borderRadius: "10px",
              px: 3.5,
              py: 1.3,
              cursor: "pointer",
            }}
          >
            Консультация
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: { xs: "block", md: "none" }, position: "relative", zIndex: 1, px: 2.5, py: 4 }}>
        <Box sx={{ position: "relative", width: "100%", mb: 3 }}>
          <Box
            sx={{
              position: "absolute",
              inset: 6,
              border: "1px solid green",
              borderRadius: "55% 45% 50% 50%",
            }}
          />
          
        </Box>

        <Typography sx={{ fontSize: 22, fontWeight: 700, color: "#3a3a3a", mb: 1.5 }}>
          О нашей компании
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#888", lineHeight: 1.4, mb: 3 }}>
          методы, направленные на избавление наркозависимого от физической и психологической тяги к
          наркотикам, а также на уменьшение методы, направленные на избавление наркозависимого от
          физической и психологической тяги к наркотикам, а также на уменьшение методы, направленные на
          избавление наркозависимого от физической и психологической тяги к наркотикам, а также на
          уменьшение
        </Typography>
        <Box
          sx={{
            bgcolor: "green",
            color: "white",
            fontSize: 16,
            fontWeight: 500,
            borderRadius: "22px",
            textAlign: "center",
            
            
          }}
        >
          Консультация
        </Box>
      </Box>
    </Box>
  );
}
