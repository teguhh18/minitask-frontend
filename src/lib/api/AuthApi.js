const API_PATH = import.meta.env.VITE_API_PATH;

export const UserRegister = (data) => {
  return fetch(`${API_PATH}/register`, {
    method: 'POST',
    mode: 'cors',
    credentials: 'omit',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(data)
  });
};

export const UserLogin = (data) => {
  return fetch(`${API_PATH}/login`, {
    method: 'POST',
    mode: 'cors',
    credentials: 'omit',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(data)
  });
};

export const UserLogout = (token) => {
  return fetch(`${API_PATH}/logout`, {
    method: 'POST', // The postman collection uses POST for logout
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
};

export const UserDetail = (token) => {
  return fetch(`${API_PATH}/user`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
};