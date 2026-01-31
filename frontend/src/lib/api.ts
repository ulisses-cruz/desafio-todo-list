const apiUrl = import.meta.env.VITE_API_URL;

export const api = {
  async get(pathname: string) {
    const url = new URL(`${apiUrl}${pathname}`);
    return fetch(url);
  },
  post(pathname: string, data: any) {
    const url = new URL(`${apiUrl}${pathname}`);
    return fetch(url, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(data),
    });
  },
  patch(pathname: string, data: any) {
    const url = new URL(`${apiUrl}${pathname}`);
    return fetch(url, {
      method: "PATCH",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(data),
    });
  },
};
