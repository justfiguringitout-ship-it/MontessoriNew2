# Prisma Schema Quick Reference Guide

## Feature to Model Mapping

### Authentication & User Management
| Feature | Models Used | Key Fields |
|---------|-------------|------------|
| User Registration | `User` | email, passwordHash, emailVerified |
| Email Verification | `User`, `EmailVerificationToken` | token, expiresAt, used |
| Login | `User` | email, passwordHash, role |
| Password Reset | `User`, `PasswordResetToken` | token, expiresAt |
| User Profile | `User`, `Subscription` | All user fields + subscription tier |

### Subscription Management
| Feature | Models Used | Key Fields |
|---------|-------------|------------|
| View Plans | `Subscription` | tier, status, currentPeriodEnd |
| Upgrade/Downgrade | `Subscription`, `RevenueAnalytics` | tier changes, billing |
| Usage Tracking | `UsageTracking` | monthYear, generationCount |
| Billing History | `Subscription` | stripeCustomerId, dates |

### Content Generation
| Feature | Models Used | Key Fields |
|---------|-------------|------------|
| Activity Generation | `ActivityGeneration`, `GeneratedActivity` | householdItems, childAge, activities |
| Word Worksheets | `ContentGeneration` | contentType='word_worksheet', parameters |
| Math Worksheets | `ContentGeneration` | contentType='math_worksheet', parameters |
| Coloring Pages | `ContentGeneration` | contentType='coloring_page', parameters |
| Generation History | `ActivityGeneration`, `ContentGeneration` | status, createdAt, userId |

### Content Management
| Feature | Models Used | Key Fields |
|---------|-------------|------------|
| My Library | `ContentGeneration` | userId, fileUrl, status='completed' |
| Collections | `UserCollection`, `CollectionItem` | name, isPublic, contentIds |
| Download Content | `ContentGeneration`, `ContentEngagement` | fileUrl, fileSize |
| Share Content | `UserCollection` | isPublic=true |

### Content Discovery
| Feature | Models Used | Key Fields |
|---------|-------------|------------|
| Search | `ContentSearchIndex` | searchableText, filters |
| Browse Categories | `ContentGeneration` | contentType, targetAge |
| Trending | `TrendingContent` | trendScore, trendPeriod |
| Ratings/Reviews | `ContentRating` | rating, reviewText |

### Admin Features
| Feature | Models Used | Key Fields |
|---------|-------------|------------|
| User Management | `User`, `Subscription` | role='admin' required |
| Content Moderation | `ModerationQueue`, `ContentFlag` | priorityLevel, status |
| System Metrics | `SystemMetric` | metricName, metricValue |
| Revenue Dashboard | `RevenueAnalytics` | totalRevenue, netRevenue |
| Activity Logs | `AdminAction` | actionType, targetId |

## Common Query Patterns

### Get User's Generation Count This Month
```prisma
UsageTracking.findUnique({
  where: {
    userId_monthYear: {
      userId: "user123",
      monthYear: "2024-12"
    }
  }
})
```

### Get User's Collections with Items
```prisma
UserCollection.findMany({
  where: { userId: "user123" },
  include: {
    collectionItems: {
      include: { content: true }
    }
  }
})
```

### Get Trending Content
```prisma
TrendingContent.findMany({
  where: { trendPeriod: "weekly" },
  orderBy: { trendScore: 'desc' },
  take: 10,
  include: { content: true }
})
```

### Check User's Subscription Status
```prisma
User.findUnique({
  where: { id: "user123" },
  include: {
    subscription: true,
    usageTracking: {
      where: { monthYear: "2024-12" }
    }
  }
})
```

## Model Field Types Reference

### Common Field Types
- `String` - Text data
- `String[]` - Array of strings (PostgreSQL array)
- `Int` - Integer numbers
- `Decimal` - Precise decimal numbers (for money)
- `Boolean` - true/false
- `DateTime` - Timestamps
- `Json` - Flexible JSON data

### Special Attributes
- `@id` - Primary key
- `@unique` - Unique constraint
- `@default()` - Default value
- `@@unique()` - Composite unique constraint
- `@relation()` - Define relationships
- `@map()` - Custom database column name
- `@@map()` - Custom database table name

## Status Values

### Generation Status
- `pending` - Request created
- `processing` - Currently generating
- `completed` - Successfully finished
- `failed` - Generation failed

### Subscription Status
- `active` - Currently active
- `cancelled` - User cancelled
- `past_due` - Payment failed
- `trialing` - In trial period

### Moderation Status
- `pending` - Awaiting review
- `reviewing` - Under review
- `approved` - Content approved
- `rejected` - Content rejected

## Usage Limits by Tier

| Tier | Monthly Limit | Price |
|------|---------------|-------|
| Free | 3 generations | $0 |
| Premium | 30 generations | $9/month |
| Ultra Premium | Unlimited | $19/month |

## Error Handling

### Generation Errors
- Check `GenerationError` table for details
- Common error types: `API_ERROR`, `VALIDATION_ERROR`, `LIMIT_EXCEEDED`

### Validation Rules
- Child age: 2-8 years
- Rating: 1-5 stars
- Priority: 1-5 (1=highest)
- Household items: Max 10 items

## Performance Tips

1. **Use Indexes**: Already defined on frequently queried fields
2. **Limit Includes**: Only include relations you need
3. **Pagination**: Use `take` and `skip` for large datasets
4. **Batch Operations**: Use `createMany` for bulk inserts
5. **Connection Pooling**: Already configured in Prisma

---

*For full documentation, see [PRISMA_SCHEMA_DOCUMENTATION.md](./PRISMA_SCHEMA_DOCUMENTATION.md)* 