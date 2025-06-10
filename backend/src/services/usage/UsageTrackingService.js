import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class UsageTrackingService {
  constructor() {
    this.usageLimits = {
      'free': 3,
      'premium': 10,
      'ultra_premium': -1 // Unlimited
    };
  }

  async getCurrentUsage(userId) {
    try {
      const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM format
      
      const usage = await prisma.usageTracking.findUnique({
        where: {
          userId_monthYear: {
            userId,
            monthYear: currentMonth
          }
        }
      });

      return usage?.generationCount || 0;
    } catch (error) {
      throw new Error(`Failed to get current usage: ${error.message}`);
    }
  }

  async getUsageLimit(userId) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { subscription: true }
      });

      if (!user) {
        throw new Error('User not found');
      }

      const tier = user.subscription?.tier || 'free';
      return this.usageLimits[tier];
    } catch (error) {
      throw new Error(`Failed to get usage limit: ${error.message}`);
    }
  }

  async checkUsageLimit(userId) {
    try {
      // If no userId (demo mode), allow unlimited usage
      if (!userId) {
        return {
          canGenerate: true,
          withinLimit: true,
          used: 0,
          limit: 999999,
          remaining: 999999,
          unlimited: true
        };
      }

      const [currentUsage, limit] = await Promise.all([
        this.getCurrentUsage(userId),
        this.getUsageLimit(userId)
      ]);

      const hasUnlimited = limit === -1;
      const withinLimit = hasUnlimited || currentUsage < limit;
      const remaining = hasUnlimited ? -1 : Math.max(0, limit - currentUsage);

      return {
        withinLimit,
        currentUsage,
        limit,
        remaining,
        unlimited: hasUnlimited
      };
    } catch (error) {
      throw new Error(`Failed to check usage limit: ${error.message}`);
    }
  }

  async incrementUsage(userId, count = 1) {
    try {
      // If no userId (demo mode), skip usage tracking
      if (!userId) {
        return {
          success: true,
          newUsage: 0,
          remaining: 999999
        };
      }

      const currentMonth = new Date().toISOString().slice(0, 7);

      // First check if user is within limits
      const usageCheck = await this.checkUsageLimit(userId);
      
      if (!usageCheck.withinLimit) {
        throw new Error('Usage limit exceeded');
      }

      // Increment usage atomically
      const result = await prisma.usageTracking.upsert({
        where: {
          userId_monthYear: {
            userId,
            monthYear: currentMonth
          }
        },
        update: {
          generationCount: {
            increment: count
          }
        },
        create: {
          userId,
          monthYear: currentMonth,
          generationCount: count
        }
      });

      // Return updated usage info
      const newUsage = result.generationCount;
      const limit = await this.getUsageLimit(userId);
      const hasUnlimited = limit === -1;
      const remaining = hasUnlimited ? -1 : Math.max(0, limit - newUsage);

      return {
        success: true,
        newUsage,
        limit,
        remaining,
        unlimited: hasUnlimited
      };
    } catch (error) {
      throw new Error(`Failed to increment usage: ${error.message}`);
    }
  }

  async getUsageHistory(userId, months = 12) {
    try {
      const endDate = new Date();
      const startDate = new Date(endDate.getFullYear(), endDate.getMonth() - months + 1, 1);
      
      const startMonth = startDate.toISOString().slice(0, 7);
      const endMonth = endDate.toISOString().slice(0, 7);

      const usage = await prisma.usageTracking.findMany({
        where: {
          userId,
          monthYear: {
            gte: startMonth,
            lte: endMonth
          }
        },
        orderBy: {
          monthYear: 'asc'
        }
      });

      // Fill in missing months with zero usage
      const history = [];
      const current = new Date(startDate);
      
      while (current <= endDate) {
        const monthKey = current.toISOString().slice(0, 7);
        const existingUsage = usage.find(u => u.monthYear === monthKey);
        
        history.push({
          month: monthKey,
          usage: existingUsage?.generationCount || 0,
          createdAt: existingUsage?.createdAt || null
        });
        
        current.setMonth(current.getMonth() + 1);
      }

      return history;
    } catch (error) {
      throw new Error(`Failed to get usage history: ${error.message}`);
    }
  }

  async resetUsage(userId, monthYear = null) {
    try {
      const targetMonth = monthYear || new Date().toISOString().slice(0, 7);

      await prisma.usageTracking.upsert({
        where: {
          userId_monthYear: {
            userId,
            monthYear: targetMonth
          }
        },
        update: {
          generationCount: 0
        },
        create: {
          userId,
          monthYear: targetMonth,
          generationCount: 0
        }
      });

      return {
        success: true,
        message: `Usage reset for ${targetMonth}`
      };
    } catch (error) {
      throw new Error(`Failed to reset usage: ${error.message}`);
    }
  }

  async getUsageAnalytics(startDate, endDate) {
    try {
      const startMonth = startDate.toISOString().slice(0, 7);
      const endMonth = endDate.toISOString().slice(0, 7);

      // Get usage by tier
      const usageByTier = await prisma.$queryRaw`
        SELECT 
          s.tier,
          DATE_TRUNC('month', ut.created_at) as month,
          SUM(ut.generation_count) as total_usage,
          COUNT(DISTINCT ut.user_id) as active_users,
          AVG(ut.generation_count) as avg_usage_per_user
        FROM usage_tracking ut
        JOIN subscriptions s ON ut.user_id = s.user_id
        WHERE ut.month_year >= ${startMonth} AND ut.month_year <= ${endMonth}
        GROUP BY s.tier, DATE_TRUNC('month', ut.created_at)
        ORDER BY month DESC, s.tier
      `;

      // Get top users by usage
      const topUsers = await prisma.$queryRaw`
        SELECT 
          u.email,
          s.tier,
          SUM(ut.generation_count) as total_usage
        FROM usage_tracking ut
        JOIN users u ON ut.user_id = u.id
        JOIN subscriptions s ON ut.user_id = s.user_id
        WHERE ut.month_year >= ${startMonth} AND ut.month_year <= ${endMonth}
        GROUP BY u.id, u.email, s.tier
        ORDER BY total_usage DESC
        LIMIT 10
      `;

      // Get usage trends
      const usageTrends = await prisma.$queryRaw`
        SELECT 
          ut.month_year,
          COUNT(DISTINCT ut.user_id) as active_users,
          SUM(ut.generation_count) as total_generations,
          AVG(ut.generation_count) as avg_per_user
        FROM usage_tracking ut
        WHERE ut.month_year >= ${startMonth} AND ut.month_year <= ${endMonth}
        GROUP BY ut.month_year
        ORDER BY ut.month_year
      `;

      return {
        usageByTier,
        topUsers,
        usageTrends,
        period: {
          start: startMonth,
          end: endMonth
        }
      };
    } catch (error) {
      throw new Error(`Failed to get usage analytics: ${error.message}`);
    }
  }

  async checkAndNotifyUsageLimits(userId) {
    try {
      const usageInfo = await this.checkUsageLimit(userId);
      
      if (usageInfo.unlimited) {
        return { shouldNotify: false };
      }

      const usagePercentage = (usageInfo.currentUsage / usageInfo.limit) * 100;
      let shouldNotify = false;
      let notificationType = null;

      // Notify at 80% usage
      if (usagePercentage >= 80 && usagePercentage < 100) {
        shouldNotify = true;
        notificationType = 'warning';
      }
      // Notify when limit is reached
      else if (usagePercentage >= 100) {
        shouldNotify = true;
        notificationType = 'limit_reached';
      }

      return {
        shouldNotify,
        notificationType,
        usageInfo,
        usagePercentage: Math.round(usagePercentage)
      };
    } catch (error) {
      throw new Error(`Failed to check usage limits for notifications: ${error.message}`);
    }
  }

  async initializeMonthlyUsage(userId) {
    try {
      const currentMonth = new Date().toISOString().slice(0, 7);
      
      // Check if usage tracking exists for current month
      const existingUsage = await prisma.usageTracking.findUnique({
        where: {
          userId_monthYear: {
            userId,
            monthYear: currentMonth
          }
        }
      });

      if (!existingUsage) {
        await prisma.usageTracking.create({
          data: {
            userId,
            monthYear: currentMonth,
            generationCount: 0
          }
        });
      }

      return {
        success: true,
        monthYear: currentMonth,
        initialized: !existingUsage
      };
    } catch (error) {
      throw new Error(`Failed to initialize monthly usage: ${error.message}`);
    }
  }

  // Cleanup old usage data (optional - for data retention)
  async cleanupOldUsage(retentionMonths = 24) {
    try {
      const cutoffDate = new Date();
      cutoffDate.setMonth(cutoffDate.getMonth() - retentionMonths);
      const cutoffMonth = cutoffDate.toISOString().slice(0, 7);

      const deleted = await prisma.usageTracking.deleteMany({
        where: {
          monthYear: {
            lt: cutoffMonth
          }
        }
      });

      return {
        success: true,
        deletedRecords: deleted.count,
        cutoffMonth
      };
    } catch (error) {
      throw new Error(`Failed to cleanup old usage data: ${error.message}`);
    }
  }
}