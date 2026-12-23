const API_URL = "https://dummyjson.com";

export async function fetchClients() {
  const response = await fetch(
    `${API_URL}/users?limit=10&select=firstName,lastName,email,image,company`,
  );

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = await response.json();

  return data.users.map((user) => ({
    id: user.id,
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    company: user.company.name,
    image: user.image,
    source: "api",
  }));
}
