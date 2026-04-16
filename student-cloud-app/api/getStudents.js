import { list } from "@vercel/blob";

export default async function handler(req, res) {
  try {
    const fileName = "students.json";

    const files = await list();
    const file = files.blobs.find(b => b.pathname === fileName);

    if (!file) {
      return res.status(200).json([]);
    }

    const response = await fetch(file.url);
    const data = await response.json();

    res.status(200).json(data);

  } catch (error) {
    res.status(500).json({ error: "Failed to load data" });
  }
}