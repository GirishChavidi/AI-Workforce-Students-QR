// src/api/studentApi.js

// Fetch single student by token
export async function fetchStudent(token) {
  try {
    const res = await fetch(`/api/verify/${token}`);

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Fetch student error:", error);
    throw error;
  }
}


// Fetch all students for Admin QR page
export async function fetchAllStudents() {
  try {
    const res = await fetch(`/api/admin/students`);

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Fetch students error:", error);
    throw error;
  }
}
