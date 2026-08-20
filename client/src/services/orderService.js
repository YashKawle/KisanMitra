import api from "./api";

// Buy / rent transactions
export const placeOrder = (payload) => api.post("/orders", payload);
export const fetchMyOrders = () => api.get("/orders/mine");
export const updateOrderStatusApi = (id, status) => api.put(`/orders/${id}`, { status });
