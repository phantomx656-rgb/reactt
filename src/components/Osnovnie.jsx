import React from "react";
import { Box, Typography } from "@mui/material";
import { FaWineBottle, FaSyringe, FaBrain, FaUserMd, FaVial, FaCommentDots } from "react-icons/fa";

export default function Directions() {
  return (
    <Box sx={{ position: "relative", bgcolor: "#08263f", overflow: "hidden" }}>
      <Box
        sx={{
          position: "absolute",
          top: 100,
          left: 90,
          width: 14,
          height: 14,
          borderRadius: "50%",
          border: "3px solid white",
        }}
      />
      <Box sx={{
          position: "absolute",
          top: 150,
          right: 80,
          width: 14,
          height: 14,
          borderRadius: "50%",
          border: "3px solid white",
        }}
      />
      <Box sx={{
          position: "absolute",
          bottom: 90,
          left: 190,
          width: 14,
          height: 14,
          borderRadius: "50%",
          border: "3px solid white",
        }}
      />
      <Box sx={{
          position: "absolute",
          bottom: 100,
          right: 220,
          width: 14,
          height: 14,
          borderRadius: "50%",
          border: "3px solid white",
        }}
      />

      <Box>
        <Box
          sx={{
            width: 1040,
            mx: "auto",
            bgcolor: "#fff",
            borderRadius: "0 0 24px 24px",
            px: 6,
            pt: 5,
            pb: 6,
          }}
        >
          <Typography sx={{ fontSize: 40, fontWeight: 700, color: "#3a3a3a", textAlign: "center", mb: 6 }}>
            Основные направления клиники
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "space-between", gap: 3 }}>
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 4,
                }}
              >
                <FaWineBottle size={26} color="#4caf50" />
              </Box>
              <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#333", mb: 1.5 }}>Алкоголизм</Typography>
              <Typography sx={{ fontSize: 14, color: "#888", lineHeight: 1.35, maxWidth: 230 }}>
                методы, направленные на избавление наркозависимого от физической и психологической тяги к
                наркотикам, а также на уменьшение
              </Typography>
            </Box>

            <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "14px",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 4,
                }}
              >
                <FaSyringe size={26} color="#4caf50" />
              </Box>
              <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#333", mb: 1.5 }}>
                Наркотическая зависимость
              </Typography>
              <Typography sx={{ fontSize: 14, color: "#888", lineHeight: 1.35, maxWidth: 230 }}>
                методы, направленные на избавление наркозависимого от физической и психологической тяги к
                наркотикам, а также на уменьшение
              </Typography>
            </Box>

            <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "14px",
                 
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 4,
                }}
              >
                <FaBrain size={26} color="#4caf50" />
              </Box>
              <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#333", mb: 1.5 }}>Созависимость</Typography>
              <Typography sx={{ fontSize: 14, color: "#888", lineHeight: 1.35, maxWidth: 230 }}>
                методы, направленные на избавление наркозависимого от физической и психологической тяги к
                наркотикам, а также на уменьшение
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ width: 900, mx: "auto", display: "flex", justifyContent: "space-between", py: 8 }}>
          <Box sx={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" }}>
            <FaUserMd size={48} />
            <Typography sx={{ fontSize: 50, fontWeight: 700, lineHeight: 1.1, mt: 1 }}>3500</Typography>
            <Typography sx={{ fontSize: 15, mt: 1.5 }}>Вылечено пациентов</Typography>
          </Box>
          <Box sx={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" }}>
            <FaVial size={48} />
            <Typography sx={{ fontSize: 50, fontWeight: 700, lineHeight: 1.1, mt: 1 }}>541</Typography>
            <Typography sx={{ fontSize: 15, mt: 1.5 }}>Поставлено капельниц</Typography>
          </Box>
          <Box sx={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" }}>
            <FaCommentDots size={48} />
            <Typography sx={{ fontSize: 50, fontWeight: 700, lineHeight: 1.1, mt: 1 }}>40</Typography>
            <Typography sx={{ fontSize: 15, mt: 1.5 }}>Негативных отзывов</Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: { xs: "block", md: "none" }, position: "relative", zIndex: 1, px: 1.5 }}>
        <Box sx={{ bgcolor: "#fff", borderRadius: "0 0 22px 22px", px: 2.5, pt: 3, pb: 4 }}>
          <Typography sx={{ fontSize: 22, fontWeight: 700, color: "#3a3a3a", textAlign: "center", mb: 3 }}>
            Основные направления клиники
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", mb: 3 }}>
            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: "12px",
               
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 2,
              }}
            >
              <FaWineBottle size={22} color="#4caf50" />
            </Box>
            <Typography sx={{ fontSize: 15, fontWeight: 700, color: "#333", mb: 1 }}>Алкоголизм</Typography>
            <Typography sx={{ fontSize: 13, color: "#888", lineHeight: 1.35 }}>
              методы, направленные на избавление наркозависимого от физической и психологической тяги к
              наркотикам, а также на уменьшение
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", mb: 3 }}>
            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: "12px",
               
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 2,
              }}
            >
              <FaSyringe size={22} color="#4caf50" />
            </Box>
            <Typography sx={{ fontSize: 15, fontWeight: 700, color: "#333", mb: 1 }}>
              Наркотическая зависимость
            </Typography>
            <Typography sx={{ fontSize: 13, color: "#888", lineHeight: 1.35 }}>
              методы, направленные на избавление наркозависимого от физической и психологической тяги к
              наркотикам, а также на уменьшение
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: "12px",
               
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 2,
              }}
            >
              <FaBrain size={22} color="#4caf50" />
            </Box>
            <Typography sx={{ fontSize: 15, fontWeight: 700, color: "#333", mb: 1 }}>Созависимость</Typography>
            <Typography sx={{ fontSize: 13, color: "#888", lineHeight: 1.35 }}>
              методы, направленные на избавление наркозависимого от физической и психологической тяги к
              наркотикам, а также на уменьшение
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", py: 4, rowGap: 3 }}>
          <Box sx={{ width: "50%", display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" }}>
            <FaUserMd size={34} />
            <Typography sx={{ fontSize: 30, fontWeight: 700, lineHeight: 1.1, mt: 0.5 }}>3500</Typography>
            <Typography sx={{ fontSize: 11, mt: 0.5, textAlign: "center" }}>Вылечено пациентов</Typography>
          </Box>
          <Box sx={{ width: "50%", display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" }}>
            <FaVial size={34} />
            <Typography sx={{ fontSize: 30, fontWeight: 700, lineHeight: 1.1, mt: 0.5 }}>541</Typography>
            <Typography sx={{ fontSize: 11, mt: 0.5, textAlign: "center" }}>Поставлено капельниц</Typography>
          </Box>
          <Box sx={{ width: "50%", display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" }}>
            <FaCommentDots size={34} />
            <Typography sx={{ fontSize: 30, fontWeight: 700, lineHeight: 1.1, mt: 0.5 }}>40</Typography>
            <Typography sx={{ fontSize: 11, mt: 0.5, textAlign: "center" }}>Негативных отзывов</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
