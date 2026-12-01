import { Router } from 'express';
import protect from '../middleware/auth.js';
import User from '../models/User.js';

const router = Router();

// Sample stats for the dashboard
router.get('/stats', protect, async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const newThisWeek = await User.countDocuments({ createdAt: { $gte: since } });
    const activeThisWeek = await User.countDocuments({ lastLogin: { $gte: since } });
    const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5).select('name email createdAt');
    res.json({ totalUsers, newThisWeek, activeThisWeek, recentUsers });
  } catch (err) {
    next(err);
  }
});

export default router;
