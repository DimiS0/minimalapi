const apiUrl = "";

async function apiRequest(pad, opties ={}) 
{
    const response = await fetch(pad ,{credentials: 'include', cache: 'no-store', ...opties});
    if(!response.ok)
    {
    throw new Error(`Request mislukt: ${response.status}`);
    }

     return response
}

export async function haalProjectenOp(signal){
    return (await apiRequest(`/projects`, {signal})).json();
}

export async function haalBlogsOp(signal){
    return (await apiRequest('/Blogs', {signal})).json();
}

export async function registreer(email, password) {
  await apiRequest("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export async function logIn(email, password) {
  await apiRequest("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export async function haalMeOp(signal) {
  return (await apiRequest("/auth/me", { signal })).json();
}

export async function logUit() {
  await apiRequest("/auth/logout", { method: "POST" });
}

export async function wijzigProject(id, project) {
  await apiRequest(`/projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project),
  });
}

export async function verwijderProject(id) {
  await apiRequest(`/projects/${id}`, { method: "DELETE" });
}

export async function maakNieuwProject(project){
  const response = await apiRequest("/projects", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(project),
  })
  return response.json();
}

export async function VerwijderBlog(id){
  await apiRequest(`/Blogs/${id}`,{method: "DELETE"})
}

export async function WijzigBlog (id, blog){
  await apiRequest(`/Blogs/${id }`, {method: "PUT", headers: {"Content-Type": "application/json"}, body: JSON.stringify(blog)})
}

export async function maakBlogAan(blog){
  const response = await apiRequest('/Blogs', {method: "POST", headers:{"Content-Type": "application/json"}, body: JSON.stringify(blog)
})
return response.json();
}