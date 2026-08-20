import api from "./api";

// Equipment rental listings
export const fetchEquipment = (params = {}) => api.get("/equipment", { params });
export const fetchMyEquipment = () => api.get("/equipment/mine");
export const createEquipmentApi = (payload) => api.post("/equipment", payload);
export const updateEquipmentApi = (id, payload) => api.put(`/equipment/${id}`, payload);
export const deleteEquipmentApi = (id) => api.delete(`/equipment/${id}`);
