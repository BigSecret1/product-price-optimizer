// /core/api-manager.js
import ApiMethods from "./api-methods";
import ENDPOINTS from "./endpoints";

class ApiManager {
  static createUser(params) {
    return ApiMethods.post(ENDPOINTS.REGISTER_USER, params);
  }

  static loginUser(params) {
    // expects { email, password }; backend should return { access, refresh, user } or tokens
    return ApiMethods.post(ENDPOINTS.LOGIN_USER, params);
  }

  // List products with optional query params (page, page_size, search, ordering, etc.)
  static listProducts(query = {}) {
    const qs = new URLSearchParams(
      Object.fromEntries(
        Object.entries(query).filter(
          ([, v]) => v !== undefined && v !== null && v !== ""
        )
      )
    ).toString();

    const url = qs
      ? `${ENDPOINTS.LIST_PRODUCTS}?${qs}`
      : ENDPOINTS.LIST_PRODUCTS;
    return ApiMethods.get(url);
  }

  static createProduct(data) {
    return ApiMethods.post(ENDPOINTS.CREATE_PRODUCT, data);
  }

  static getProduct(id) {
    return ApiMethods.get(ENDPOINTS.DETAIL_PRODUCT(id));
  }

  static updateProduct(id, data) {
    return ApiMethods.put(ENDPOINTS.UPDATE_PRODUCT(id), data);
  }

  static deleteProduct(id) {
    return ApiMethods.delete(ENDPOINTS.DELETE_PRODUCT(id));
  }
}

export default ApiManager;
