import api from "./api";

// Dashboard
export const fetchAdminStats = () => api.get("/admin/stats");

// Users
export const fetchAllUsers = () => api.get("/admin/users");
export const createUserApi = (payload) => api.post("/admin/users", payload);
export const updateUserApi = (id, payload) => api.put(`/admin/users/${id}`, payload);
export const deleteUserApi = (id) => api.delete(`/admin/users/${id}`);

// Listings
export const fetchAllListingsAdmin = () => api.get("/admin/listings");
export const updateListingAdminApi = (id, payload) => api.put(`/admin/listings/${id}`, payload);
export const deleteListingAdminApi = (id) => api.delete(`/admin/listings/${id}`);

// Equipment
export const fetchAllEquipmentAdmin = () => api.get("/admin/equipment");
export const updateEquipmentAdminApi = (id, payload) => api.put(`/admin/equipment/${id}`, payload);
export const deleteEquipmentAdminApi = (id) => api.delete(`/admin/equipment/${id}`);

// Orders
export const fetchAllOrdersAdmin = () => api.get("/admin/orders");

// Site settings / content
export const fetchAdminSettings = () => api.get("/admin/settings");
export const updateAdminSettings = (payload) => api.put("/admin/settings", payload);
