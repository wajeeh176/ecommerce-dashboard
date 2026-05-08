import {
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { useState } from "react";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import { useForm } from "react-hook-form";

import { useDispatch } from "react-redux";

import { login } from "../../features/auth/authSlice";

import { useNavigate } from "react-router-dom";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
  } = useForm();

  const [showPassword, setShowPassword] =
    useState(false);

  const onSubmit = (data) => {
    dispatch(login(data));
    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: { xs: 2, md: 4 },
        display: "flex",
        alignItems: "center",
        background:
          "radial-gradient(circle at top left, rgba(37, 99, 235, 0.12), transparent 32%), radial-gradient(circle at top right, rgba(14, 165, 233, 0.12), transparent 28%), linear-gradient(180deg, #f8fbff 0%, #eef4ff 100%)",

      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
            gap: 3,
            alignItems: "stretch",
            
          }}
        >
          <Paper
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              borderRadius: 5,
              color: "common.white",
              background: "linear-gradient(135deg, #0f172a 0%, #1d4ed8 60%, #0ea5e9 100%)",
              boxShadow: "0 24px 70px rgba(15, 23, 42, 0.2)",
              display: { xs: "none", md: "flex" },
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 560,
             
            }}
          >
            <Stack spacing={4}>
              <Avatar sx={{ width: 56, height: 56, bgcolor: "rgba(255,255,255,0.16)" }}>
                EA
              </Avatar>

              <Box>
                <Typography variant="overline" sx={{ letterSpacing: "0.18em", color: "rgba(255,255,255,0.72)" }}>
                  Ecommerce Admin Dashboard
                </Typography>
                <Typography variant="h3" sx={{ mt: 1, fontWeight: 800, maxWidth: 420 }}>
                  Manage your store with a clean, modern control center.
                </Typography>
                <Typography variant="body1" sx={{ mt: 2, maxWidth: 460, color: "rgba(255,255,255,0.8)" }}>
                  Track users, products, orders, and shipments from a professional SaaS-style dashboard.
                </Typography>
              </Box>

              
            </Stack>

           
          </Paper>

          <Paper
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              borderRadius: 5,
              boxShadow: "0 24px 70px rgba(15, 23, 42, 0.12)",
            }}
          >
            <Stack spacing={0.5} sx={{ mb: 4 }}>
              <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: "-0.03em" }}>
                Welcome back
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Sign in to continue to your admin dashboard.
              </Typography>
            </Stack>

            <form onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={2.25}>
                <TextField
                  fullWidth
                  label="Email"
                  autoComplete="email"
                  {...register("email", {
                    required: "Email is required",
                  })}
                />

                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  {...register("password", {
                    required: "Password is required",
                  })}
                  
                />

                <Button fullWidth variant="contained" type="submit" sx={{ py: 1.3 }}>
                  Sign In
                </Button>
              </Stack>
            </form>

            <Divider sx={{ my: 3 }} />

          </Paper>
        </Box>
      </Container>
    </Box>
  );
}