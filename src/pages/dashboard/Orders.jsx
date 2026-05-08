import { useSelector } from "react-redux";
import { Chip, IconButton, Stack, Tooltip } from "@mui/material";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";

import ResponsiveTable from "../../components/dashboard/ResponsiveTable";
import { capitalize, formatCurrency, formatDate } from "../../utils/formatters";

export default function Orders() {
  const orders = useSelector((state) => state.orders.list);

  const columns = [
    { label: "ID", field: "id", minWidth: 72, noWrap: true },
    { label: "User ID", field: "userId", minWidth: 96, noWrap: true },
    {
      label: "Total",
      field: "totalAmount",
      minWidth: 140,
      render: (order) => formatCurrency(order.totalAmount),
    },
    { label: "Payment", field: "paymentMethod", minWidth: 220 },
    {
      label: "Status",
      field: "status",
      minWidth: 130,
      render: (order) => {
        const color =
          order.status === "completed"
            ? "success"
            : order.status === "pending"
            ? "warning"
            : "default";

        return <Chip label={capitalize(order.status)} size="small" color={color} variant="outlined" />;
      },
    },
    {
      label: "Date",
      field: "createdAt",
      minWidth: 130,
      render: (order) => formatDate(order.createdAt),
    },
  ];

  return (
    <ResponsiveTable
      title="Orders"
      subtitle="Track order status, payments, and fulfillment timing in one place."
      rows={orders}
      columns={columns}
      emptyTitle="No orders yet"
      emptyDescription="Orders will appear here once customers place them."
    />
  );
}