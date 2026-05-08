import { useSelector } from "react-redux";

import Grid from "@mui/material/Grid";
import {
  Box,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";

import StatCard from "../../components/dashboard/StatCard";
import { formatCurrency } from "../../utils/formatters";

export default function Dashboard() {
  const users = useSelector((state) => state.users.list);
  const products = useSelector((state) => state.products.list);
  const orders = useSelector((state) => state.orders.list);
  const shipments = useSelector((state) => state.shipments.list);

  const totalRevenue = orders.reduce((total, order) => total + order.totalAmount, 0);
  const activeProducts = products.filter((product) => product.status === "active").length;
  const completedOrders = orders.filter((order) => order.status === "completed").length;
  const deliveredShipments = shipments.filter((shipment) => shipment.status === "delivered").length;
  const pendingOrders = orders.filter((order) => order.status === "pending").length;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Paper
        sx={{
          p: { xs: 2, sm: 2.5, md: 4 },
          borderRadius: 4,
          color: "common.white",
          background: "linear-gradient(135deg, #0f172a 0%, #1d4ed8 58%, #0ea5e9 100%)",
          boxShadow: "0 22px 60px rgba(15, 23, 42, 0.18)",
        }}
      >
        <Stack
          spacing={1.5}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            width: "100%",
          }}
        >
          <Box
            sx={{
              maxWidth: "100%",
              width: "100%",
              px: { xs: 0, sm: 2 },
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography variant={{ xs: "h5", sm: "h4" }} sx={{ fontWeight: 800 }}>
              Dashboard Overview
            </Typography>

            <Typography
              variant="body2"
              sx={{
                mt: 1,
                color: "rgba(255,255,255,0.8)",
                maxWidth: 720,
              }}
            >
              A polished command center for revenue, orders, users, and fulfillment.
            </Typography>
          </Box>
        </Stack>
      </Paper>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Users"
            value={users.length}
            description="Active accounts"
            trend={12.4}
            icon={<PeopleAltRoundedIcon />}
            accent="#2563eb"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Products"
            value={products.length}
            description={`${activeProducts} active listings`}
            trend={8.7}
            icon={<Inventory2RoundedIcon />}
            accent="#0ea5e9"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Orders"
            value={orders.length}
            description={`${completedOrders} completed`}
            trend={6.2}
            icon={<ReceiptLongRoundedIcon />}
            accent="#14b8a6"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Revenue"
            value={formatCurrency(totalRevenue)}
            description={`${pendingOrders} pending orders`}
            trend={14.9}
            icon={<LocalShippingRoundedIcon />}
            accent="#8b5cf6"
          />
        </Grid>
      </Grid>

      <Paper
        sx={{
          p: { xs: 2, sm: 2.5, md: 3 },
          borderRadius: 4,
          boxShadow: "0 18px 50px rgba(15, 23, 42, 0.08)",
          overflow: "hidden",
        }}
      >
        <Stack spacing={2}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Store health
          </Typography>

          <Stack 
            direction="row" 
            spacing={1} 
            flexWrap="wrap" 
            useFlexGap
            sx={{ overflow: "auto", pb: 0.5 }}
          >
            <Chip 
              label={`${completedOrders} completed`} 
              color="success" 
              variant="outlined"
              size="small"
              sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
            />
            <Chip 
              label={`${pendingOrders} pending`} 
              color="warning" 
              variant="outlined"
              size="small"
              sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
            />
            <Chip 
              label={`${deliveredShipments} delivered`} 
              color="primary" 
              variant="outlined"
              size="small"
              sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
            />
            <Chip 
              label={formatCurrency(totalRevenue)} 
              color="info" 
              variant="outlined"
              size="small"
              sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
            />
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}