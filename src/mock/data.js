export const users = [
  { id: 1, name: "Admin", email: "admin@gmail.com", password: "123456", role: "admin" },
  { id: 2, name: "User", email: "user@gmail.com", password: "123456", role: "user" },
  { id: 3, name: "Wajeeh", email: "wajeeh@gmail.com", password: "123456", role: "user" },
  { id: 4, name: "Ali Khan", email: "ali@gmail.com", password: "123456", role: "user" },
  { id: 5, name: "Sara Ahmed", email: "sara@gmail.com", password: "123456", role: "user" },
  { id: 6, name: "Hassan Raza", email: "hassan@gmail.com", password: "123456", role: "user" },
  { id: 7, name: "Ayesha Malik", email: "ayesha@gmail.com", password: "123456", role: "user" },
  { id: 8, name: "Usman Tariq", email: "usman@gmail.com", password: "123456", role: "user" },
  { id: 9, name: "Fatima Noor", email: "fatima@gmail.com", password: "123456", role: "user" },
  { id: 10, name: "Bilal Ahmed", email: "bilal@gmail.com", password: "123456", role: "user" },
];


export const products = [
  { id: 1, name: "Nike Shoes", description: "Running shoes", price: 5000, category: "Shoes", stock: 10, status: "active" },
  { id: 2, name: "iPhone 15", description: "Apple smartphone", price: 250000, category: "Mobiles", stock: 5, status: "active" },
  { id: 3, name: "Samsung Galaxy S24", description: "Flagship phone", price: 220000, category: "Mobiles", stock: 8, status: "active" },
  { id: 4, name: "MacBook Air M2", description: "Apple laptop", price: 320000, category: "Laptops", stock: 4, status: "active" },
  { id: 5, name: "HP Pavilion", description: "Windows laptop", price: 180000, category: "Laptops", stock: 6, status: "active" },
  { id: 6, name: "Adidas Hoodie", description: "Winter hoodie", price: 7000, category: "Clothing", stock: 15, status: "active" },
  { id: 7, name: "Casio Watch", description: "Digital watch", price: 4500, category: "Accessories", stock: 20, status: "active" },
  { id: 8, name: "Gaming Chair", description: "Ergonomic chair", price: 35000, category: "Furniture", stock: 3, status: "active" },
  { id: 9, name: "Bluetooth Speaker", description: "Portable speaker", price: 8000, category: "Electronics", stock: 12, status: "active" },
  { id: 10, name: "AirPods Pro", description: "Apple earbuds", price: 60000, category: "Electronics", stock: 7, status: "active" },
];

export const orders = [
  { id: 1, userId: 1, totalAmount: 15000, status: "pending", paymentMethod: "Cash on Delivery", createdAt: "2026-05-07" },
  { id: 2, userId: 2, totalAmount: 25000, status: "completed", paymentMethod: "Credit Card", createdAt: "2026-05-06" },
  { id: 3, userId: 3, totalAmount: 5000, status: "completed", paymentMethod: "Cash on Delivery", createdAt: "2026-05-05" },
  { id: 4, userId: 4, totalAmount: 320000, status: "pending", paymentMethod: "Bank Transfer", createdAt: "2026-05-04" },
  { id: 5, userId: 5, totalAmount: 18000, status: "completed", paymentMethod: "Credit Card", createdAt: "2026-05-03" },
  { id: 6, userId: 6, totalAmount: 7000, status: "cancelled", paymentMethod: "Cash on Delivery", createdAt: "2026-05-02" },
  { id: 7, userId: 7, totalAmount: 4500, status: "completed", paymentMethod: "Credit Card", createdAt: "2026-05-01" },
  { id: 8, userId: 8, totalAmount: 35000, status: "pending", paymentMethod: "Cash on Delivery", createdAt: "2026-04-30" },
  { id: 9, userId: 9, totalAmount: 8000, status: "completed", paymentMethod: "Bank Transfer", createdAt: "2026-04-29" },
  { id: 10, userId: 10, totalAmount: 60000, status: "completed", paymentMethod: "Credit Card", createdAt: "2026-04-28" },
];


export const shipments = [
  { id: 1, orderId: 1, trackingNumber: "TRK123456", carrier: "FedEx", status: "shipped", estimatedDelivery: "2026-05-10", createdAt: "2026-05-07" },
  { id: 2, orderId: 2, trackingNumber: "TRK987654", carrier: "DHL", status: "delivered", estimatedDelivery: "2026-05-08", createdAt: "2026-05-06" },
  { id: 3, orderId: 3, trackingNumber: "TRK112233", carrier: "TCS", status: "delivered", estimatedDelivery: "2026-05-07", createdAt: "2026-05-05" },
  { id: 4, orderId: 4, trackingNumber: "TRK445566", carrier: "FedEx", status: "processing", estimatedDelivery: "2026-05-12", createdAt: "2026-05-04" },
  { id: 5, orderId: 5, trackingNumber: "TRK778899", carrier: "DHL", status: "shipped", estimatedDelivery: "2026-05-09", createdAt: "2026-05-03" },
  { id: 6, orderId: 6, trackingNumber: "TRK990011", carrier: "TCS", status: "cancelled", estimatedDelivery: "2026-05-06", createdAt: "2026-05-02" },
  { id: 7, orderId: 7, trackingNumber: "TRK223344", carrier: "FedEx", status: "delivered", estimatedDelivery: "2026-05-05", createdAt: "2026-05-01" },
  { id: 8, orderId: 8, trackingNumber: "TRK556677", carrier: "DHL", status: "processing", estimatedDelivery: "2026-05-11", createdAt: "2026-04-30" },
  { id: 9, orderId: 9, trackingNumber: "TRK889900", carrier: "TCS", status: "shipped", estimatedDelivery: "2026-05-08", createdAt: "2026-04-29" },
  { id: 10, orderId: 10, trackingNumber: "TRK101112", carrier: "FedEx", status: "delivered", estimatedDelivery: "2026-05-07", createdAt: "2026-04-28" },
];