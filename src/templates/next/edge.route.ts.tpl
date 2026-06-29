import type { NextApiRequest, NextApiResponse } from 'next';

/**
 * Edge route example (Next.js pages API style).
 * Path: /api__ROUTE__
 * Note: In a real app move to /app or route handlers with runtime: 'edge'
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Example: personalization via cookie at edge
  const user = req.cookies['session'] || null;
  // Fetch or compute data at edge
  const data = { message: 'Edge response', user: user ? { id: user } : null };
  // Short caching for edge personalization patterns:
  res.setHeader('Cache-Control', 'private, no-cache, s-maxage=60, stale-while-revalidate=30');
  res.status(200).json(data);
}
