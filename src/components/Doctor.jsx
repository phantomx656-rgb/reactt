import React from "react";
import { Box, Typography } from "@mui/material";
import img from '../assets/doctor.png'


export default function Doctor() {
  return (
    <Box sx={{ bgcolor: "#e8f7f8", overflow: "hidden" }}>
      <Box sx={{ display: { xs: "none", md: "block" }, maxWidth: 1000, mx: "auto", pt: 5, pb: 6, px: 3 }}>
        <Typography sx={{ fontSize: 30, fontWeight: 700, color: "#3a3a3a", textAlign: "center", mb: 4 }}>
          Наши доктора
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 3 }}>
          <Box sx={{ width: 240 }}>
            <Box sx={{ bgcolor: "#e1e8e8", borderRadius: "16px", height: 220, overflow: "hidden" }}>
              <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
            </Box>
            <Box
              sx={{
                bgcolor: "#fff",
                borderRadius: "14px",
                mx: 2,
                mt: -5,
                position: "relative",
                py: 1.5,
                px: 1.5,
                textAlign: "center",
              }}
            >
              <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#222", mb: 0.5 }}>Евгения Роял</Typography>
              <Typography sx={{ fontSize: 12, color: "#888", lineHeight: 1.3 }}>
                Врач кандидатских наук и технологий
              </Typography>
            </Box>
          </Box>

          <Box sx={{ width: 240 }}>
            <Box sx={{ bgcolor: "#dde7ee", borderRadius: "16px", height: 220, overflow: "hidden" }}>
              <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
            </Box>
            <Box
              sx={{
                bgcolor: "#fff",
                borderRadius: "14px",
                mx: 2,
                mt: -5,
                position: "relative",
                py: 1.5,
                px: 1.5,
                textAlign: "center",
              }}
            >
              <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#222", mb: 0.5 }}>Евгения Роял</Typography>
              <Typography sx={{ fontSize: 12, color: "#888", lineHeight: 1.3 }}>
                Врач кандидатских наук и технологий
              </Typography>
            </Box>
          </Box>

          <Box sx={{ width: 240 }}>
            <Box sx={{ bgcolor: "#e9efef", borderRadius: "16px", height: 220, overflow: "hidden" }}>
              <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
            </Box>
            <Box
              sx={{
                bgcolor: "#fff",
                borderRadius: "14px",
                mx: 2,
                mt: -5,
                position: "relative",
                py: 1.5,
                px: 1.5,
                textAlign: "center",
              }}
            >
              <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#222", mb: 0.5 }}>Евгения Роял</Typography>
              <Typography sx={{ fontSize: 12, color: "#888", lineHeight: 1.3 }}>
                Врач кандидатских наук и технологий
              </Typography>
            </Box>
          </Box>

          <Box sx={{ width: 240 }}>
            <Box sx={{ bgcolor: "#dbeaf1", borderRadius: "16px", height: 220, overflow: "hidden" }}>
              <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
            </Box>
            <Box
              sx={{
                bgcolor: "#fff",
                borderRadius: "14px",
                mx: 2,
                mt: -5,
                position: "relative",
                py: 1.5,
                px: 1.5,
                textAlign: "center",
              }}
            >
              <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#222", mb: 0.5 }}>Евгения Роял</Typography>
              <Typography sx={{ fontSize: 12, color: "#888", lineHeight: 1.3 }}>
                Врач кандидатских наук и технологий
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Box
            sx={{
              bgcolor: "#4caf50",
              color: "#fff",
              fontSize: 13,
              fontWeight: 500,
              borderRadius: "12px",
              px: 7,
              py: 1.5,
              cursor: "pointer",
            }}
          >
            Врачи
          </Box>
        </Box>
      </Box>

     
    </Box>
  );
}
