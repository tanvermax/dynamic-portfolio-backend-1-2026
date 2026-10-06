import {
  ShipmentStatus,
  ShipmentPriority,
} from "./shipment.interface";

export const ShipmentStatusOptions = [
  { value: ShipmentStatus.PENDING, label: "Pending" },
  { value: ShipmentStatus.PICKED_UP, label: "Picked Up" },
  { value: ShipmentStatus.IN_TRANSIT, label: "In Transit" },
  { value: ShipmentStatus.OUT_FOR_DELIVERY, label: "Out for Delivery" },
  { value: ShipmentStatus.DELIVERED, label: "Delivered" },
  { value: ShipmentStatus.RETURNED, label: "Returned" },
  { value: ShipmentStatus.CANCELLED, label: "Cancelled" },
];

export const ShipmentPriorityOptions = [
  { value: ShipmentPriority.STANDARD, label: "Standard" },
  { value: ShipmentPriority.HIGH, label: "High" },
  { value: ShipmentPriority.URGENT, label: "Urgent" },
];

// 🔥 Status transition rules
export const AllowedShipmentTransitions: Record<
  ShipmentStatus,
  ShipmentStatus[]
> = {
  [ShipmentStatus.PENDING]: [
    ShipmentStatus.PICKED_UP,
    ShipmentStatus.CANCELLED,
  ],
  [ShipmentStatus.PICKED_UP]: [
    ShipmentStatus.IN_TRANSIT,
    ShipmentStatus.CANCELLED,
  ],
  [ShipmentStatus.IN_TRANSIT]: [
    ShipmentStatus.OUT_FOR_DELIVERY,
    ShipmentStatus.RETURNED,
  ],
  [ShipmentStatus.OUT_FOR_DELIVERY]: [
    ShipmentStatus.DELIVERED,
    ShipmentStatus.RETURNED,
  ],
  [ShipmentStatus.DELIVERED]: [
    ShipmentStatus.RETURNED,
  ],
  [ShipmentStatus.RETURNED]: [],
  [ShipmentStatus.CANCELLED]: [],
};

export const PACKAGE_TYPES = [
  "Box",
  "Crate",
  "Pallet",
  "Tube",
  "Envelope",
  "Bag",
  "Drum",
  "Other",
];

export const WEIGHT_UNITS = ["kg", "lbs"];
export const DIMENSION_UNITS = ["cm", "in"];