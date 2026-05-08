import { useDispatch, useSelector } from "react-redux";
import { Chip, IconButton, Stack, Tooltip } from "@mui/material";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";

import ResponsiveTable from "../../components/dashboard/ResponsiveTable";
import { deleteShipment } from "../../features/shipments/shipmentSlice";
import { capitalize, formatDate } from "../../utils/formatters";

export default function Shipments() {
  const shipments = useSelector((state) => state.shipments.list);

  const columns = [
    { label: "ID", field: "id", minWidth: 72, noWrap: true },
    { label: "Order ID", field: "orderId", minWidth: 96, noWrap: true },
    { label: "Tracking #", field: "trackingNumber", minWidth: 180, noWrap: true },
    { label: "Carrier", field: "carrier", minWidth: 140 },
    {
      label: "Status",
      field: "status",
      minWidth: 130,
      render: (shipment) => {
        const color =
          shipment.status === "delivered"
            ? "success"
            : shipment.status === "shipped"
            ? "primary"
            : shipment.status === "returned"
            ? "error"
            : "warning";

        return <Chip label={capitalize(shipment.status)} size="small" color={color} variant="outlined" />;
      },
    },
    {
      label: "Delivery Date",
      field: "estimatedDelivery",
      minWidth: 140,
      render: (shipment) => formatDate(shipment.estimatedDelivery),
    },
  ];

  return (
    <ResponsiveTable
      title="Shipments"
      subtitle="Monitor shipment progress, delivery dates, and tracking numbers."
      rows={shipments}
      columns={columns}
      emptyTitle="No shipments available"
      emptyDescription="Shipments will show up once orders are packed and dispatched."
    />
  );
}