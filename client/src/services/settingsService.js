import api from "./api";

// Public site content (hero copy, about text, contact info) that the
// admin can edit from the Admin Dashboard.
export const fetchPublicSettings = () => api.get("/settings");
