import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
  headers: { "Content-Type": "application/json" },
});

// Profile
export const getProfile = () => api.get("/profile/");
export const updateProfile = (data) => api.put("/profile/", data);

// Skills
export const getSkills = () => api.get("/skills/");
export const createSkill = (data) => api.post("/skills/", data);
export const updateSkill = (id, data) => api.put(`/skills/${id}`, data);
export const deleteSkill = (id) => api.delete(`/skills/${id}`);

// Experience
export const getExperiences = () => api.get("/experience/");
export const createExperience = (data) => api.post("/experience/", data);
export const updateExperience = (id, data) => api.put(`/experience/${id}`, data);
export const deleteExperience = (id) => api.delete(`/experience/${id}`);

// Projects
export const getProjects = () => api.get("/projects/");
export const createProject = (data) => api.post("/projects/", data);
export const updateProject = (id, data) => api.put(`/projects/${id}`, data);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

// Education
export const getEducation = () => api.get("/education/");
export const createEducation = (data) => api.post("/education/", data);
export const updateEducation = (id, data) => api.put(`/education/${id}`, data);
export const deleteEducation = (id) => api.delete(`/education/${id}`);

export default api;
