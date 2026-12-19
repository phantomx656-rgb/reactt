import React from "react";
import { Box, Typography } from "@mui/material";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaPhoneAlt, FaGlasses, FaListUl } from "react-icons/fa";
import { MdLocationOn, MdArrowDropDown } from "react-icons/md";
import img from '../assets/IMG.png'

export default function Header() {
  return (
    <Box sx={{ position: "relative", minHeight: "100vh", overflow: "hidden", bgcolor: "#fff" }}>
      <Box
        sx={{
          position: "absolute",
          top: -120,
          left: -80,
          width: 520,
          height: 420,
          bgcolor: "#e6f7ee",
          borderRadius: "50% 60% 70% 40%",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: 120,
          right: -160,
          width: 520,
          height: 620,
          bgcolor: "#eaf8f0",
          borderRadius: "60% 40% 30% 70%",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -140,
          left: "45%",
          width: 420,
          height: 260,
          bgcolor: "#e6f7ee",
          borderRadius: "50%",
        }}
      />

      <Box sx={{ display: { xs: "none", md: "block" }, position: "relative", zIndex: 1, maxWidth: 1200, mx: "auto", pt: 2, px: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 3, mb: 1.5 }}>
          <Box sx={{ display: "flex", gap: 2.5 }}>
            <FaFacebookF size={14} color="#333" />
            <FaInstagram size={14} color="#333" />
            <FaTwitter size={14} color="#4caf50" />
            <FaYoutube size={14} color="#333" />
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <MdLocationOn size={18} color="#444" />
            <Typography sx={{ fontSize: 12, color: "#333" }}>
              Краснодарский край. г Сочи. Северная. 6
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.7 }}>
                <FaPhoneAlt size={11} color="#4caf50" />
                <Typography sx={{ fontSize: 12, color: "#4caf50" }}>+7 (862) 225-73-29</Typography>
              </Box>
              <Typography sx={{ fontSize: 12, color: "#333" }}>+800 (225)-73-29</Typography>
            </Box>
            <Typography sx={{ fontSize: 9, color: "#4caf50", textDecoration: "underline" }}>
              Звонок бесплатный и анонимный
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "stretch",
            bgcolor: "#fff",
            borderRadius: "14px",
            boxShadow: "0 4px 18px rgba(0,0,0,0.12)",
            overflow: "hidden",
            height: 66,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", px: 3, mr: 3 }}>
            <Typography sx={{ fontSize: 22, fontWeight: 700, color: "#222" }}>
              Narko.<span style={{ color: "#4caf50" }}>Net</span>
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", flex: 1, justifyContent: "space-between", pr: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
              <Typography sx={{ fontSize: 12, color: "#444", fontWeight: 500 }}>Алкоголизм</Typography>
              <MdArrowDropDown size={18} color="#4caf50" />
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
              <Typography sx={{ fontSize: 12, color: "#444", fontWeight: 500 }}>Наркомания</Typography>
              <MdArrowDropDown size={18} color="#4caf50" />
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
              <Typography sx={{ fontSize: 12, color: "#444", fontWeight: 500 }}>Другие зависимости</Typography>
              <MdArrowDropDown size={18} color="#4caf50" />
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
              <Typography sx={{ fontSize: 12, color: "#444", fontWeight: 500 }}>Клиника</Typography>
              <MdArrowDropDown size={18} color="#4caf50" />
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
              <Typography sx={{ fontSize: 12, color: "#444", fontWeight: 500 }}>Статьи</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
              <Typography sx={{ fontSize: 12, color: "#444", fontWeight: 500 }}>Контакты</Typography>
            </Box>
          </Box>

          <Box
            sx={{
              width: 110,
              bgcolor: "#4caf50",
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.3,
              cursor: "pointer",
            }}
          >
            <FaGlasses size={16} />
            <Typography sx={{ fontSize: 9, textAlign: "center", textDecoration: "underline", lineHeight: 1.2 }}>
              Версия для слабовидящих
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 9, px: 3 }}>
          <Box sx={{ maxWidth: 420 }}>
            <Typography sx={{ fontSize: 38, fontWeight: 700, color: "#3a3a3a", lineHeight: 1.2, mb: 2 }}>
              Семь круглосуточных бригад
            </Typography>
            <Typography sx={{ fontSize: 15, color: "#777", mb: 3 }}>
              Выезд в течении <span style={{ color: "#00a99d" }}>20 минут</span>
            </Typography>
            <Box
              sx={{
                display: "inline-block",
                bgcolor: "#4caf50",
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                borderRadius: "10px",
                px: 3,
                py: 1.5,
                cursor: "pointer",
              }}
            >
              Вызов нарколога на дом
            </Box>
          </Box>

          <Box sx={{ width: 460 }}>
            <img src={img} alt="" style={{ width: "100%" }} />
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: { xs: "block", md: "none" }, position: "relative", zIndex: 1, px: 2.5, pt: 2.5, pb: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2.5 }}>
            <FaFacebookF size={18} color="#333" />
            <FaInstagram size={20} color="#333" />
            <FaTwitter size={20} color="#4caf50" />
            <FaYoutube size={20} color="#333" />
          </Box>

          <Box
            sx={{
              width: 52,
              height: 52,
              bgcolor: "#4caf50",
              color: "#fff",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <FaListUl size={22} />
          </Box>
        </Box>

        <Typography sx={{ fontSize: 32, fontWeight: 700, color: "#3a3a3a", lineHeight: 1.2, mb: 2 }}>
          Семь круглосуточных бригад
        </Typography>
        <Typography sx={{ fontSize: 16, color: "#777", mb: 3 }}>
          Выезд в течении <span style={{ color: "#00a99d" }}>20 минут</span>
        </Typography>

        <Box
          sx={{
            bgcolor: "#4caf50",
            color: "#fff",
            fontSize: 17,
            fontWeight: 500,
            borderRadius: "24px",
            textAlign: "center",
            py: 1.8,
            mb: 3,
            cursor: "pointer",
          }}
        >
          Вызов нарколога на дом
        </Box>

        <Box sx={{ width: "100%" }}>
          <img src={img} alt="" style={{ width: "100%" }} />
        </Box>
      </Box>
    </Box>
  );
}
