// API endpoints configuration

export const API_ENDPOINTS = {
  exceptions: {
    list: "/api/v1/exceptions",
    detail: (id: string) => `/api/v1/exceptions/${id}`,
    stats: "/api/v1/exceptions/stats",
    assign: (id: string) => `/api/v1/exceptions/${id}/assign`,
    resolve: (id: string) => `/api/v1/exceptions/${id}/resolve`,
    updateStatus: (id: string) => `/api/v1/exceptions/${id}/status`,
  },
} as const;
