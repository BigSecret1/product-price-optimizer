export const BASE_URL = "http://localhost:8000";

const ENDPOINTS = {
  // Auth
  REGISTER_USER: "/api/users/register/",
  LOGIN_USER: "/api/users/login/",

  // Products
  CREATE_PRODUCT: "/api/products/",
  LIST_PRODUCTS: "/api/products/",
  DETAIL_PRODUCT: (id) => `/api/products/${id}/`,
  UPDATE_PRODUCT: (id) => `/api/products/${id}/`,
  DELETE_PRODUCT: (id) => `/api/products/${id}/`,
};

export default ENDPOINTS;
