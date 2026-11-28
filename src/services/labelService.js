import apiClient from '../utils/apiClient';
import { ENDPOINTS } from './endpoints';

export const getLabels = () => apiClient.get(ENDPOINTS.labels.base);
export const createLabel = (name) => apiClient.post(ENDPOINTS.labels.base, { name });
export const renameLabel = (labelId, name) => apiClient.put(ENDPOINTS.labels.byId(labelId), { name });
export const deleteLabel = (labelId) => apiClient.delete(ENDPOINTS.labels.byId(labelId));

export const labelsFromResponse = (response) => {
  const data = response.data;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.labels)) return data.labels;
  return [];
};
