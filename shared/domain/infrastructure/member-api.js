import { server } from "../../../shared/domain/infrastructure/base";
import { memberApis } from "../../../shared/domain/constants";

/**
 * Get all members with optional filtering and pagination
 * @param {Object} params - Query parameters
 * @param {string} params.search - Search term
 * @param {string} params.career_discipline - Filter by career discipline
 * @param {string} params.ministry - Filter by ministry
 * @param {string} params.marital_status - Filter by marital status
 * @param {string} params.extension - Filter by extension
 * @param {number} params.per_page - Number of items per page
 * @param {number} params.page - Page number
 */
export const getMembers = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  Object.keys(params).forEach(key => {
    if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
      queryParams.append(key, params[key]);
    }
  });

  const url = queryParams.toString() ? `${memberApis.list}?${queryParams.toString()}` : memberApis.list;
  const response = await server.get(url);
  
  return response;
};

/**
 * Get a single member by ID
 * @param {string|number} id - Member ID
 */
export const getMember = async (id) => {
  const response = await server.get(`${memberApis.show}/${id}`);
  return response;
};

/**
 * Create a new member
 * @param {Object} memberData - Member data
 */
export const createMember = async (memberData) => {
  const response = await server.post(memberApis.create, memberData);
  return response;
};

/**
 * Update an existing member
 * @param {string|number} id - Member ID
 * @param {Object} memberData - Updated member data
 */
export const updateMember = async (id, memberData) => {
  const response = await server.put(`${memberApis.update}/${id}`, memberData);
  return response;
};

/**
 * Delete a member
 * @param {string|number} id - Member ID
 */
export const deleteMember = async (id) => {
  const response = await server.delete(`${memberApis.delete}/${id}`);
  return response;
};

/**
 * Get filter options for dropdowns
 */
export const getMemberFilterOptions = async () => {
  const response = await server.get(memberApis.filterOptions);
  return response;
};

/**
 * Health check endpoint
 */
export const healthCheck = async () => {
  const response = await server.get(memberApis.health);
  return response;
};
