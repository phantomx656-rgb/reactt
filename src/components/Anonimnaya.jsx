import React from "react";
import { Box, Typography } from "@mui/material";
import { FaHourglassHalf } from "react-icons/fa";

export default function Anonimniy() {
  return (
    <Box
      sx={{
        position: "relative",
        bgcolor: "#fff",
        overflow: "hidden",
        borderRadius: { xs: "0 0 22px 22px", md: 0 },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: -40,
          left: -160,
          width: 360,
          height: 520,
          border: "1px solid #4caf50",
          borderRadius: "60% 40% 30% 70%",
          display: { xs: "none", md: "block" },
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: 60,
          left: 12,
          width: 10,
          height: 10,
          borderRadius: "50%",
          border: "2px solid #00a99d",
          display: { xs: "none", md: "block" },
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: 50,
          left: 90,
          width: 10,
          height: 10,
          borderRadius: "50%",
          border: "2px solid #00a99d",
          display: { xs: "none", md: "block" },
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: { xs: "100%", md: 760 },
          mx: "auto",
          px: { xs: 2.5, md: 0 },
          py: { xs: 3, md: 5 },
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: 22, md: 28 },
            fontWeight: 700,
            color: "#3a3a3a",
            lineHeight: 1.25,
            mb: 1.5,
          }}
        >
          Анонимная наркологическая клиника в Сочи: преимущества обращения к нам
        </Typography>

        <Typography sx={{ fontSize: { xs: 14, md: 11 }, color: "#888", mb: 1.5 }}>
          Мы предлагаем комплексную реабилитацию наркоманов и алкоголиков
        </Typography>

        <Box sx={{ display: "flex", gap: 1.5, mb: 1.5, pl: { xs: 0, md: 2 } }}>
          <Box sx={{ pt: 0.4 }}>
            <FaHourglassHalf size={9} color="#4caf50" />
          </Box>
          <Typography sx={{ fontSize: { xs: 14, md: 11 }, color: "#888", lineHeight: 1.4 }}>
            если вам нужна профессиональная помощь, обращайтесь к нам. Штат клиники состоит из опытных
            узкоквалифицированных медиков — с вами будут работать неврологи и психологи, наркологи и
            психиатры
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1.5, mb: 1.5, pl: { xs: 0, md: 2 } }}>
          <Box sx={{ pt: 0.4 }}>
            <FaHourglassHalf size={9} color="#4caf50" />
          </Box>
          <Typography sx={{ fontSize: { xs: 14, md: 11 }, color: "#888", lineHeight: 1.4 }}>
            мы оказываем широкий спектр услуг: начиная от лечения на дому (кодирование, капельницы и
            прочие услуги) заканчивая комплексной реабилитацией в стационаре
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1.5, mb: 1.5, pl: { xs: 0, md: 2 } }}>
          <Box sx={{ pt: 0.4 }}>
            <FaHourglassHalf size={9} color="#4caf50" />
          </Box>
          <Typography sx={{ fontSize: { xs: 14, md: 11 }, color: "#888", lineHeight: 1.4 }}>
            гарантируем полную анонимность. Вы можете быть уверены, что мы сохраним полную
            конфиденциальность данных, полученных от вас в ходе диагностики и лечения
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1.5, pl: { xs: 0, md: 2 } }}>
          <Box sx={{ pt: 0.4 }}>
            <FaHourglassHalf size={9} color="#4caf50" />
          </Box>
          <Typography sx={{ fontSize: { xs: 14, md: 11 }, color: "#888", lineHeight: 1.4 }}>
            используем самые современные методики, доказавшие свою эффективность, и лучшие препараты.
            Большой выбор методик и медикаментов позволяет нам подобрать индивидуальный план лечения для
            каждого пациента с учетом особенностей его организма, выраженности зависимости,
            замотивированности и так далее
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
