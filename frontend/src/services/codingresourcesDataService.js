import axios from 'axios';

const backendUrl = process.env.REACT_APP_BACKEND_URL;

class CodingResourcesDataService {
  getAll(page = 0, description = null) {
    let url = `${backendUrl}/api/v1/fnm/codingresources?page=${page}`;
    if (description) {
      url += `&description=${description}`;
    }
    console.log("Axios is requesting:", url); // <--- ADD THIS LINE
    return axios.get(url);
  }
}

const dataService = new CodingResourcesDataService();
export default dataService;