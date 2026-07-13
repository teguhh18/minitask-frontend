const API_PATH = import.meta.env.VITE_API_PATH;

const headers = (token) => ({
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  'Authorization': `Bearer ${token}`
});

export const taskListByProject = (token, projectId) => {
  return fetch(`${API_PATH}/project/${projectId}/tasks`, {
    method: 'GET',
    headers: headers(token)
  });
};

export const taskDetail = (token, id) => {
  return fetch(`${API_PATH}/tasks/${id}`, {
    method: 'GET',
    headers: headers(token)
  });
};

export const taskCreate = (token, projectId, data) => {
  return fetch(`${API_PATH}/project/${projectId}/tasks`, {
    method: 'POST',
    headers: headers(token),
    body: JSON.stringify(data)
  });
};

export const taskUpdate = (token, id, data) => {
  return fetch(`${API_PATH}/tasks/${id}`, {
    method: 'POST', // Laravel Method Spoofing
    headers: headers(token),
    body: JSON.stringify({ ...data, _method: 'PUT' })
  });
};

export const taskDelete = (token, id) => {
  return fetch(`${API_PATH}/tasks/${id}`, {
    method: 'DELETE',
    headers: headers(token)
  });
};