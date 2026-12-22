export function requireAdmin(req, res, next) {
  const key = req.headers["x-admin-key"];
  const expected = process.env.ADMIN_API_KEY || "dev-admin-secret";
  if (!key || key !== expected) {
    return res.status(401).json({ error: "Unauthorized: invalid admin key" });
  }
  next();
}
