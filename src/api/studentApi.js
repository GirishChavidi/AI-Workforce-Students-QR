export async function fetchStudent(token) {
  const res = await fetch(`/api/verify/${token}`);

  if (!res.ok) {
    throw new Error("Failed to fetch student");
  }

  return res.json();
}
