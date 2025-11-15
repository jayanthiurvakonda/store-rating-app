const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

export async function apiPost(path, body, token) {
  const res = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json', ...(token?{ Authorization: 'Bearer ' + token }: {}) },
    body: JSON.stringify(body)
  });
  return res.json();
}

export async function apiGet(path, token) {
  const res = await fetch(`${API}${path}`, {
    headers: { ...(token?{ Authorization: 'Bearer ' + token }: {}) }
  });
  return res.json();
}
