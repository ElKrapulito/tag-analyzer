import axios from 'axios';

// If running in Docker/Nginx, the API is proxied via /api
// If running locally, it might still be localhost:5000. 
// We can check environment or just default to the relative path if served by nginx.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export interface Tag {

  id: string;
  tag_name: string;
}

export interface Grant {
  id: string;
  grant_name: string;
  grant_description: string;
  tags: Tag[];
}

export interface CreateGrantDto {
  id: string;
  grant_name: string;
  grant_description: string;
}

export const grantsApi = {
  createGrant: async (grant: CreateGrantDto): Promise<Grant> => {
    const response = await axios.post(`${API_URL}/grants`, grant);
    return response.data;
  },
  fetchGrants: async (): Promise<Grant[]> => {
    const response = await axios.get(`${API_URL}/grants`);
    return response.data;
  }
};

