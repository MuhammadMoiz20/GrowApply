import { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.status(200).json({
    message: '🌱 GrowApply API',
    version: '0.1.0',
    status: 'healthy'
  });
}
