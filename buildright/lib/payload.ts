import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // Make sure Payload is running on port 3000
});

export const fetchProjects = async () => {
  const response = await api.get('/projects', {
    params: { depth: 2 },
  });
  return response.data.docs;
};

export const fetchSiteInfo = async () => {
  const response = await api.get('/globals/site-info');
  return response.data;
};
