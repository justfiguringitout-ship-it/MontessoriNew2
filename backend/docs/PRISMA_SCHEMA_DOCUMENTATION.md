# Montessori Platform Database Schema Documentation

## Overview

This document provides comprehensive documentation for the Montessori Platform's database schema. The schema is implemented using Prisma ORM with PostgreSQL and consists of 24 models that support all features across the 29 frontend screens.

## Database Configuration

- **Database**: PostgreSQL
- **Connection**: `postgresql://user@localhost:5432/montessori_db`
- **Schema**: Public schema
- **ORM**: Prisma 6.2.0

## Core Models

### 1. User Model

**Purpose**: Central user authentication and profile management

```prisma
model User {
  id            String   @id @default(cuid())
  email         String   @unique
  passwordHash  String   
  emailVerified Boolean  @default(false)
  role          String   @default("user") // "user" | "admin"
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  deletedAt     DateTime?
}
```

**Key Features**:
- Soft delete support with `deletedAt`
- Role-based access control (user/admin)
- Email verification tracking
- One-to-many relationships with most other models

**Frontend Support**:
- Login/Registration screens
- User profile management
- Admin dashboard access control

### 2. Subscription Model

**Purpose**: Manages subscription tiers and billing

```prisma
model Subscription {
  id                   String   @id @default(cuid())
  userId               String   @unique
  stripeCustomerId     String?
  stripeSubscriptionId String?
  tier                 String   @default("free") // "free" | "premium" | "ultra_premium"
  status               String   @default("active")
  currentPeriodStart   DateTime
  currentPeriodEnd     DateTime
}
```

**Subscription Tiers**:
- **Free**: 3 generations/month
- **Premium**: $9/month - 30 generations/month
- **Ultra Premium**: $19/month - Unlimited generations

**Frontend Support**:
- Subscription management screen
- Billing history
- Plan upgrade/downgrade flows

### 3. UsageTracking Model

**Purpose**: Tracks monthly usage limits per user

```prisma
model UsageTracking {
  id              String   @id @default(cuid())
  userId          String
  monthYear       String   // Format: YYYY-MM
  generationCount Int      @default(0)
}
```

**Frontend Support**:
- Usage dashboard
- Generation limit warnings
- Monthly reset tracking

## Content Generation Models

### 4. ActivityGeneration Model

**Purpose**: Tracks AI-generated Montessori activities

```prisma
model ActivityGeneration {
  id             String   @id @default(cuid())
  userId         String
  householdItems String[] // Array of items used
  childAge       Int      // 2-8 years
  activityType   String?  // Optional activity category
  llmProvider    String   // "openai" | "gemini"
  status         String   @default("pending")
  retryCount     Int      @default(0)
  errorMessage   String?
  completedAt    DateTime?
}
```

**Frontend Support**:
- Activity generation wizard
- Generation history
- Error handling displays

### 5. GeneratedActivity Model

**Purpose**: Stores individual activities from generation sessions

```prisma
model GeneratedActivity {
  id                 String   @id @default(cuid())
  generationId       String
  activityNumber     Int
  title              String
  description        String
  materialsNeeded    String[]
  instructions       String
  learningObjectives String[]
  estimatedDuration  String?
  difficultyLevel    String?
  safetyNotes        String?
}
```

**Frontend Support**:
- Activity detail views
- Activity cards in listings
- PDF export content

### 6. ContentGeneration Model

**Purpose**: Tracks all types of generated content (worksheets, coloring pages)

```prisma
model ContentGeneration {
  id               String   @id @default(cuid())
  userId           String
  contentType      String   // "word_worksheet" | "math_worksheet" | "coloring_page"
  generationMethod String   // "template_based" | "ai_generated" | "algorithmic"
  parameters       Json     // Flexible parameters for different content types
  status           String   @default("pending")
  filename         String?
  fileUrl          String?
  fileSize         Int?
  thumbnailUrl     String?
  pageCount        Int      @default(1)
  difficultyLevel  String?
  targetAge        Int?
}
```

**Frontend Support**:
- Worksheet generator screens
- Content library displays
- Download management

## Content Organization Models

### 7. UserCollection Model

**Purpose**: User-created collections for organizing content

```prisma
model UserCollection {
  id          String   @id @default(cuid())
  userId      String
  name        String
  description String?
  isPublic    Boolean  @default(false)
}
```

**Frontend Support**:
- Collections management screen
- Public/private collection toggles
- Collection sharing features

### 8. CollectionItem Model

**Purpose**: Many-to-many relationship between collections and content

```prisma
model CollectionItem {
  id           String   @id @default(cuid())
  collectionId String
  contentId    String
  addedAt      DateTime @default(now())
  
  @@unique([collectionId, contentId])
}
```

## Content Discovery Models

### 9. ContentSearchIndex Model

**Purpose**: Optimized search indexing for content discovery

```prisma
model ContentSearchIndex {
  contentId          String   @id
  title              String
  description        String?
  contentType        String
  targetAge          Int?
  difficultyLevel    String?
  materialsUsed      String[]
  learningObjectives String[]
  searchableText     String   // Concatenated searchable content
}
```

**Frontend Support**:
- Advanced search functionality
- Filter options
- Quick search results

### 10. ContentRating Model

**Purpose**: User ratings and reviews for content

```prisma
model ContentRating {
  id            String   @id @default(cuid())
  contentId     String
  userId        String
  rating        Int      // 1-5 stars
  reviewText    String?
  isHelpfulVote Int      @default(0)
  
  @@unique([contentId, userId])
}
```

**Frontend Support**:
- Rating displays
- Review submission
- Helpful vote tracking

### 11. TrendingContent Model

**Purpose**: Tracks trending content for discovery features

```prisma
model TrendingContent {
  id           String   @id @default(cuid())
  contentId    String
  trendScore   Decimal  // Calculated popularity score
  trendPeriod  String   // "daily" | "weekly" | "monthly"
  rankPosition Int?
  
  @@unique([contentId, trendPeriod])
}
```

**Frontend Support**:
- Trending section on discovery page
- Popular content widgets
- Time-based trending filters

## Admin & Moderation Models

### 12. ModerationQueue Model

**Purpose**: Content moderation workflow management

```prisma
model ModerationQueue {
  id               String   @id @default(cuid())
  contentId        String
  flagId           String?
  priorityLevel    Int      @default(3) // 1-5 priority
  queueReason      String
  autoFlagged      Boolean  @default(false)
  assignedTo       String?
  status           String   @default("pending")
  resolutionAction String?
}
```

**Frontend Support**:
- Admin moderation dashboard
- Priority queue display
- Assignment workflow

### 13. AdminAction Model

**Purpose**: Audit trail for admin activities

```prisma
model AdminAction {
  id            String   @id @default(cuid())
  adminUserId   String
  actionType    String
  targetType    String
  targetId      String?
  actionDetails Json
  reason        String?
}
```

**Frontend Support**:
- Admin activity logs
- Audit trail displays
- Action history tracking

### 14. SystemMetric Model

**Purpose**: System performance and business metrics

```prisma
model SystemMetric {
  id          String   @id @default(cuid())
  metricName  String
  metricValue Decimal
  metricUnit  String?
  tags        Json?
  recordedAt  DateTime @default(now())
}
```

**Frontend Support**:
- Admin dashboard metrics
- Performance graphs
- System health indicators

## Analytics Models

### 15. UserAnalytics Model

**Purpose**: Detailed user behavior tracking

```prisma
model UserAnalytics {
  id        String   @id @default(cuid())
  userId    String
  sessionId String?
  eventType String
  eventData Json
  pageUrl   String?
  userAgent String?
  ipAddress String?
}
```

**Event Types**:
- `activity_generated`
- `worksheet_created`
- `content_downloaded`
- `collection_created`
- `subscription_upgraded`

### 16. RevenueAnalytics Model

**Purpose**: Financial metrics and subscription analytics

```prisma
model RevenueAnalytics {
  id                     String   @id @default(cuid())
  dateRecorded           DateTime
  subscriptionTier       String
  newSubscriptions       Int
  cancelledSubscriptions Int
  upgrades               Int
  downgrades             Int
  totalRevenue           Decimal
  stripeFees             Decimal
  netRevenue             Decimal
  
  @@unique([dateRecorded, subscriptionTier])
}
```

**Frontend Support**:
- Admin revenue dashboard
- Subscription metrics
- Financial reports

## Support Models

### 17. SupportTicket Model

**Purpose**: Customer support ticket management

```prisma
model SupportTicket {
  id              String   @id @default(cuid())
  userId          String?
  email           String
  subject         String
  description     String
  category        String?
  priority        String   @default("medium")
  status          String   @default("open")
  assignedTo      String?
  resolutionNotes String?
}
```

**Frontend Support**:
- Support ticket submission
- Admin ticket management
- Status tracking

## Relationships Summary

### One-to-One Relationships
- User ↔ Subscription

### One-to-Many Relationships
- User → ActivityGeneration
- User → ContentGeneration
- User → UserCollection
- User → ContentRating
- ActivityGeneration → GeneratedActivity
- ContentGeneration → ContentRating

### Many-to-Many Relationships
- UserCollection ↔ ContentGeneration (through CollectionItem)

## Indexes and Performance

### Primary Indexes
- All `id` fields use CUID for distributed uniqueness
- Email uniqueness on User model
- Composite unique constraints for preventing duplicates

### Query Optimization
- `monthYear` index on UsageTracking for quick usage lookups
- `contentType` and `status` commonly used for filtering
- Full-text search on `searchableText` in ContentSearchIndex

## Data Integrity

### Cascade Deletes
- User deletion cascades to all user-owned content
- Maintains referential integrity throughout

### Soft Deletes
- User model supports soft deletes with `deletedAt`
- Preserves data for compliance/recovery

### Validation Rules
- Age constraints: 2-8 years for child activities
- Rating constraints: 1-5 stars
- Priority levels: 1-5 for moderation queue

## Migration Strategy

1. **Initial Migration**: Creates all tables with constraints
2. **Seed Data**: Populates development data matching all frontend screens
3. **Production Migration**: Uses `prisma migrate deploy` for production

## Security Considerations

1. **Password Storage**: Uses bcrypt hashing (never stored in plain text)
2. **API Keys**: Stored securely in environment variables
3. **PII Protection**: User emails and personal data encrypted at rest
4. **Role-Based Access**: Admin vs user role separation

## Future Considerations

1. **Scalability**: Schema supports horizontal scaling with CUID IDs
2. **Multi-tenancy**: Can be extended for organization-level accounts
3. **Internationalization**: Text fields support Unicode for multiple languages
4. **Archive Strategy**: Soft delete pattern allows for data archival

---

*Last Updated: December 2024*
*Schema Version: 1.0.0*
*Total Models: 24* 