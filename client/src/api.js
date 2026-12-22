const API = "http://localhost:5000/api";
export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("bloodconnect_token");
  const headers = { ...(options.body instanceof FormData ? {} : {"Content-Type":"application/json"}), ...(token ? {Authorization:`Bearer ${token}`} : {}), ...(options.headers||{}) };
  const response = await fetch(`${API}${path}`, {...options, headers});
  const data = await response.json().catch(()=>({}));
  if(!response.ok) throw new Error(data.message||"Something went wrong.");
  return data;
}
