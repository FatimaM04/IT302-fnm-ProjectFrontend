import axios from 'axios';

const backendUrl = process.env.REACT_APP_BACKEND_URL;

class CodingResourcesDataService {
  getAll(page = 0, description = null) {
    let url = `${backendUrl}/api/v1/fnm/codingresources?page=${page}`;
    if (description) url += `&description=${description}`;
    return axios.get(url);
  }

  getComments(resourceId) {
    return axios.get(`${backendUrl}/api/v1/fnm/codingresources/comment/${resourceId}`);
  }

  createComment(data) {
    return axios.post(`${backendUrl}/api/v1/fnm/codingresources/comment`, data);
  }

  updateComment(data) {
    return axios.put(`${backendUrl}/api/v1/fnm/codingresources/comment`, data);
  }

  deleteComment(data) {
    return axios.delete(`${backendUrl}/api/v1/fnm/codingresources/comment`, { data });
  }
}

const dataService = new CodingResourcesDataService();
export default dataService;