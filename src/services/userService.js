import api from './api';

const userService = {
  getProfile: async () => {
    const response = await api.get('/users/me');
    return response.data;
  },

  getAllUsers: async (page = 1, limit = 10, search = '') => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    if (search) {
      params.append('search', search);
    }

    const response = await api.get(`/users?${params.toString()}`);
    return response.data;
  },
};

export default userService;