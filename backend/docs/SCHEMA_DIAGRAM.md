# Database Schema Diagram

## Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ ActivityGeneration : creates
    User ||--o{ ContentGeneration : creates
    User ||--o{ UserCollection : owns
    User ||--o{ ContentRating : rates
    User ||--o{ ContentEngagement : engages
    User ||--o{ UserAnalytics : generates
    User ||--o{ SupportTicket : submits
    User ||--o{ ContentFlag : flags
    User ||--o{ AdminAction : performs
    User ||--|| Subscription : has
    User ||--o{ UsageTracking : tracks
    
    Subscription {
        string tier
        string status
        datetime currentPeriodStart
        datetime currentPeriodEnd
        string stripeCustomerId
    }
    
    ActivityGeneration ||--o{ GeneratedActivity : contains
    ActivityGeneration ||--o{ GenerationError : logs
    
    ContentGeneration ||--o{ ContentRating : receives
    ContentGeneration ||--o{ CollectionItem : included_in
    ContentGeneration ||--o{ ContentEngagement : tracks
    ContentGeneration ||--|| ContentSearchIndex : indexed_by
    ContentGeneration ||--o{ TrendingContent : appears_in
    
    UserCollection ||--o{ CollectionItem : contains
    
    ModerationQueue ||--|| ContentGeneration : reviews
    ModerationQueue ||--o| ContentFlag : triggered_by
    
    GeneratedActivity {
        string title
        string description
        string[] materialsNeeded
        string instructions
        string[] learningObjectives
    }
    
    ContentGeneration {
        string contentType
        string generationMethod
        json parameters
        string status
        string fileUrl
    }
    
    UserCollection {
        string name
        string description
        boolean isPublic
    }
```

## Core Relationships

### User-Centric Relationships
- **User** is the central entity connecting to most features
- One user has one subscription (1:1)
- One user can create many activities and content (1:N)
- One user can own many collections (1:N)

### Content Relationships
- **ContentGeneration** represents all generated content (worksheets, activities)
- Content can be in multiple collections through **CollectionItem** (M:N)
- Content has ratings, engagement tracking, and search indexing

### Activity Generation Flow
1. User creates **ActivityGeneration** request
2. System generates multiple **GeneratedActivity** records
3. Errors logged in **GenerationError** table
4. Results saved as **ContentGeneration** for library

### Admin & Analytics
- **AdminAction** provides audit trail
- **UserAnalytics** tracks all user events
- **RevenueAnalytics** tracks financial metrics
- **SystemMetric** monitors platform health

## Key Design Patterns

### 1. Soft Deletes
- User model has `deletedAt` field for recovery

### 2. Status Tracking
- Generation models track `status`: pending → processing → completed/failed
- Support tickets track: open → assigned → resolved

### 3. Flexible Parameters
- JSON fields for extensible parameters
- Supports different content types without schema changes

### 4. Time-Series Data
- UsageTracking by month (YYYY-MM format)
- RevenueAnalytics by date
- TrendingContent by period (daily/weekly/monthly)

### 5. Search Optimization
- Dedicated ContentSearchIndex table
- Pre-computed searchable text
- Denormalized for performance

## Database Conventions

1. **Primary Keys**: All use CUID for distributed systems
2. **Timestamps**: createdAt, updatedAt on most models
3. **Foreign Keys**: Named as `<model>Id` (e.g., userId)
4. **Arrays**: PostgreSQL native arrays for lists
5. **JSON**: For flexible, schema-less data
6. **Decimals**: For precise financial calculations 