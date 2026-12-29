const API_URL = import.meta.env.VITE_API_URL;

//COMMON API FUNCTIONS

async function apiRequest(endpoint, options = {}) {

    const response = await fetch(`${API_URL}${endpoint}`, options);
}
