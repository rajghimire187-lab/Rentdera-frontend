import client from "./client";

// ── Auth ─────────────────────────────────────────────────────────────────────
export const authApi = {
  register:           (data)  => client.post("/auth/register", data),
  login:              (data)  => client.post("/auth/login", data),
  logout:             ()      => client.post("/auth/logout"),
  refresh:            (token) => client.post("/auth/refresh", { refreshToken: token }),
  me:                 ()      => client.get("/auth/me"),
  forgotPassword:     (email) => client.post("/auth/forgot-password", { email }),
  resetPassword:      (data)  => client.post("/auth/reset-password", data),
  verifyEmail:        (token) => client.get(`/auth/verify-email?token=${token}`),
  resendVerification: ()      => client.post("/auth/resend-verification"),
};

// ── Users ────────────────────────────────────────────────────────────────────
export const usersApi = {
  getProfile:     ()     => client.get("/users/profile"),
  updateProfile:  (data) => client.put("/users/profile", data),
  updateAvatar:   (form) => client.put("/users/avatar",   form, { headers: { "Content-Type": "multipart/form-data" } }),
  changePassword: (data) => client.put("/users/password", data),
  getById:        (id)   => client.get(`/users/${id}`),
};

// ── Properties ────────────────────────────────────────────────────────────────
export const propertiesApi = {
  getAll:       (params) => client.get("/properties",     { params }),
  getMy:        (params) => client.get("/properties/my",  { params }),
  getOne:       (id)     => client.get(`/properties/${id}`),
  create:       (data)   => client.post("/properties", data),
  update:       (id, data) => client.put(`/properties/${id}`, data),
  remove:       (id)     => client.delete(`/properties/${id}`),
  uploadImages: (id, form) => client.post(`/properties/${id}/images`, form, { headers: { "Content-Type": "multipart/form-data" } }),
  deleteImage:  (id, imageId) => client.delete(`/properties/${id}/images/${imageId}`),
};

// ── Applications ─────────────────────────────────────────────────────────────
export const applicationsApi = {
  getAll:    (params) => client.get("/applications",   { params }),
  getOne:    (id)     => client.get(`/applications/${id}`),
  create:    (data)   => client.post("/applications", data),
  update:    (id, data) => client.patch(`/applications/${id}`, data),
  withdraw:  (id)     => client.patch(`/applications/${id}/withdraw`),
};

// ── Viewings ──────────────────────────────────────────────────────────────────
export const viewingsApi = {
  getAll:  (params)    => client.get("/viewings",      { params }),
  create:  (data)      => client.post("/viewings", data),
  update:  (id, data)  => client.patch(`/viewings/${id}`, data),
  remove:  (id)        => client.delete(`/viewings/${id}`),
};

// ── Payments ──────────────────────────────────────────────────────────────────
export const paymentsApi = {
  getAll:         (params) => client.get("/payments",          { params }),
  getSummary:     ()       => client.get("/payments/summary"),
  createIntent:   (data)   => client.post("/payments/intent",  data),
  subscribe:      (plan)   => client.post("/payments/subscribe", { plan }),
  cancelSub:      ()       => client.post("/payments/subscribe/cancel"),
  changePlan:     (plan)   => client.post("/payments/subscribe/change", { plan }),
};

// ── Messages ──────────────────────────────────────────────────────────────────
export const messagesApi = {
  getConversations:  ()          => client.get("/messages/conversations"),
  startConversation: (participantId) => client.post("/messages/conversations", { participantId }),
  getMessages:       (id, params)   => client.get(`/messages/conversations/${id}`, { params }),
  sendMessage:       (id, content)  => client.post(`/messages/conversations/${id}`, { content }),
};

// ── Reviews ───────────────────────────────────────────────────────────────────
export const reviewsApi = {
  getAll:  (params)    => client.get("/reviews",      { params }),
  create:  (data)      => client.post("/reviews",     data),
  update:  (id, data)  => client.put(`/reviews/${id}`, data),
  remove:  (id)        => client.delete(`/reviews/${id}`),
};

// ── Notifications ─────────────────────────────────────────────────────────────
export const notificationsApi = {
  getAll:      ()   => client.get("/notifications"),
  markOne:     (id) => client.patch(`/notifications/${id}/read`),
  markAll:     ()   => client.patch("/notifications/read-all"),
  remove:      (id) => client.delete(`/notifications/${id}`),
};

// ── Analytics ─────────────────────────────────────────────────────────────────
export const analyticsApi = {
  get: () => client.get("/analytics"),
};

// ── Admin ─────────────────────────────────────────────────────────────────────
export const adminApi = {
  getUsers:             (params)      => client.get("/admin/users",                  { params }),
  toggleUserStatus:     (id)          => client.patch(`/admin/users/${id}/status`),
  changeUserRole:       (id, role)    => client.patch(`/admin/users/${id}/role`,     { role }),
  deleteUser:           (id)          => client.delete(`/admin/users/${id}`),
  getAllProperties:      (params)      => client.get("/admin/properties",             { params }),
  updatePropertyStatus: (id, data)    => client.patch(`/admin/properties/${id}/status`, data),
};

// ── Amenities ─────────────────────────────────────────────────────────────────
export const amenitiesApi = {
  getAll:  ()          => client.get("/amenities"),
  create:  (data)      => client.post("/amenities",     data),
  update:  (id, data)  => client.put(`/amenities/${id}`, data),
  remove:  (id)        => client.delete(`/amenities/${id}`),
};

// ── Upload ────────────────────────────────────────────────────────────────────
export const uploadApi = {
  propertyImages: (form) => client.post("/upload/property-images", form, { headers: { "Content-Type": "multipart/form-data" } }),
  avatar:         (form) => client.post("/upload/avatar",          form, { headers: { "Content-Type": "multipart/form-data" } }),
  deleteFile:     (publicId) => client.delete(`/upload/${encodeURIComponent(publicId)}`),
};
