import axios from 'axios';

const API_URL = 'http://localhost:5000';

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

