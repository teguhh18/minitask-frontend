const API_PATH = import.meta.env.VITE_API_PATH;

const headers = (token) => ({
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  'Authorization': `Bearer ${token}`
});

export const projectList = (token) => {
  return fetch(`${API_PATH}/project`, {
    method: 'GET',
    headers: headers(token)
  });
};

export const projectDetail = (token, id) => {
  return fetch(`${API_PATH}/project/${id}`, {
    method: 'GET',
    headers: headers(token)
  });
};

export const projectCreate = (token, data) => {
  return fetch(`${API_PATH}/project`, {
    method: 'POST',
    headers: headers(token),
    body: JSON.stringify(data)
  });
};

export const projectUpdate = (token, id, data) => {
  return fetch(`${API_PATH}/project/${id}`, {
    method: 'POST', // Laravel Method Spoofing
    headers: headers(token),
    body: JSON.stringify({ ...data, _method: 'PUT' })
  });
};

export const projectDelete = (token, id) => {
  return fetch(`${API_PATH}/project/${id}`, {
    method: 'DELETE',
    headers: headers(token)
  });
};