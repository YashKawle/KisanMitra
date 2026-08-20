import api from "./api";

// Produce / marketplace listings
export const fetchListings = (params = {}) => api.get("/listings", { params });
export const fetchMyListings = () => api.get("/listings/mine");
export const createListingApi = (payload) => api.post("/listings", payload);
export const updateListingApi = (id, payload) => api.put(`/listings/${id}`, payload);
export const deleteListingApi = (id) => api.delete(`/listings/${id}`);
