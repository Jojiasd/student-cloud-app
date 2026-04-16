import { put, list } from "@vercel/blob";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  const { name, age } = req.body;

  const newStudent = {
    name,
    age,
    time: new Date().toISOString()
  };

  const fileName = "students.json";

  let students = [];

  try {
    const files = await list();
    const file = files.blobs.find(b => b.pathname === fileName);

    if (file) {
      const existing = await fetch(file.url);
      students = await existing.json();
    }
  } catch (err) {}

  students.push(newStudent);

  const blob = await put(fileName, JSON.stringify(students), {
    access: "public",
    contentType: "application/json"
  });

  res.status(200).json({
    message: "Student saved in cloud",
    url: blob.url
  });
}