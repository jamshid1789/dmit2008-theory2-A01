import profile from "../../data/profile.json";

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: "method not allowed" });
  }

  return res.status(200).json(profile.about ?? null);
}