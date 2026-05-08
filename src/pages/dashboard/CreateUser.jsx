import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { addUser } from "../../features/users/userSlice";

export default function CreateUser() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      role: "user",
    },
  });

  const onSubmit = (data) => {
    const newUser = {
      id: Date.now(),
      ...data,
    };

    dispatch(addUser(newUser));
    navigate("/users");
  };

  return (
    <Paper
      sx={{
        maxWidth: 840,
        mx: "auto",
        p: { xs: 2.5, sm: 3, md: 4 },
        borderRadius: 4,
        boxShadow: "0 18px 50px rgba(15, 23, 42, 0.08)",
      }}
    >
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: "-0.03em" }}>
            Create User
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Add a new team member with clean validation and a responsive layout.
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
              gap: 2,
            }}
          >
            <TextField
              fullWidth
              label="Name"
              autoComplete="name"
              error={Boolean(errors.name)}
              helperText={errors.name?.message}
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name should be at least 2 characters",
                },
              })}
            />

            <TextField
              fullWidth
              label="Email"
              type="email"
              autoComplete="email"
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />

            <TextField
              fullWidth
              select
              label="Role"
              error={Boolean(errors.role)}
              helperText={errors.role?.message}
              {...register("role", {
                required: "Role is required",
              })}
            >
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </TextField>

            <TextField
              fullWidth
              label="Notes"
              placeholder="Optional internal note"
              multiline
              minRows={1}
              {...register("notes")}
            />
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} justifyContent="flex-end" sx={{ mt: 3 }}>
            <Button variant="outlined" onClick={() => navigate("/users")}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={isSubmitting}>
              Create User
            </Button>
          </Stack>
        </Box>
      </Stack>
    </Paper>
  );
}