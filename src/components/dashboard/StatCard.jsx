import { alpha } from "@mui/material/styles";
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import TrendingDownRoundedIcon from "@mui/icons-material/TrendingDownRounded";

export default function StatCard({
  title,
  value,
  description,
  icon,
  trend,
  accent = "#2563eb",
}) {
  const isPositive = trend >= 0;
  const TrendIcon = isPositive
    ? TrendingUpRoundedIcon
    : TrendingDownRoundedIcon;

  return (
    <Card
      sx={(theme) => ({
        height: "100%",
        borderRadius: 4,
        border: "1px solid",
        borderColor: alpha(theme.palette.primary.main, 0.08),
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(248,250,252,0.96) 100%)",
        boxShadow: "0 18px 50px rgba(15, 23, 42, 0.08)",
        transition: "transform 160ms ease, box-shadow 160ms ease",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 22px 60px rgba(15, 23, 42, 0.12)",
        },
      })}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 }, height: "100%" }}>
        <Stack spacing={2} sx={{ height: "100%" }}>
          <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={2}>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                {title}
              </Typography>
              <Typography variant="h4" sx={{ mt: 0.75, fontWeight: 700, letterSpacing: "-0.04em" }}>
                {value}
              </Typography>
            </Box>

            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 3,
                display: "grid",
                placeItems: "center",
                color: accent,
                backgroundColor: alpha(accent, 0.1),
              }}
            >
              {icon}
            </Box>
          </Stack>

          <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: "auto" }}>
            {trend !== undefined && trend !== null && (
              <Box
                sx={(theme) => ({
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.5,
                  px: 1,
                  py: 0.5,
                  borderRadius: 999,
                  color: isPositive ? theme.palette.success.main : theme.palette.error.main,
                  backgroundColor: isPositive ? alpha(theme.palette.success.main, 0.08) : alpha(theme.palette.error.main, 0.08),
                  fontSize: 12,
                  fontWeight: 700,
                })}
              >
                <TrendIcon sx={{ fontSize: 16 }} />
                {trend > 0 ? "+" : ""}
                {trend}%
              </Box>
            )}

            {description && (
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                {description}
              </Typography>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
