# Backend Documentation

## Overview

This directory contains comprehensive documentation for the Montessori Platform backend, focusing on the database schema and system architecture.

## Documentation Files

### 📄 [PRISMA_SCHEMA_DOCUMENTATION.md](./PRISMA_SCHEMA_DOCUMENTATION.md)
**Comprehensive Schema Documentation**
- Detailed explanation of all 24 database models
- Field descriptions and data types
- Relationships between models
- Frontend feature mapping
- Security and performance considerations

### 📊 [SCHEMA_DIAGRAM.md](./SCHEMA_DIAGRAM.md) 
**Visual Database Diagram**
- Mermaid ER diagram showing all relationships
- Visual representation of data flow
- Key design patterns explained
- Database conventions

### 🚀 [SCHEMA_QUICK_REFERENCE.md](./SCHEMA_QUICK_REFERENCE.md)
**Developer Quick Reference**
- Feature-to-model mapping table
- Common query patterns
- Status value enumerations
- Usage limits and validation rules
- Performance tips

## Quick Start for Developers

### Finding the Right Model

1. **By Feature**: Check the [Quick Reference](./SCHEMA_QUICK_REFERENCE.md#feature-to-model-mapping) for feature-to-model mapping
2. **By Relationship**: View the [Schema Diagram](./SCHEMA_DIAGRAM.md) for visual relationships
3. **By Detail**: Read the [Full Documentation](./PRISMA_SCHEMA_DOCUMENTATION.md) for comprehensive information

### Common Tasks

#### Setting Up the Database
```bash
# Create database
createdb montessori_db

# Run migrations
npm run migrate

# Seed with test data
npm run db:seed
```

#### Viewing the Schema
```bash
# Open Prisma Studio for visual database browser
npm run db:studio
```

## Key Concepts

### User Tiers & Limits
- **Free**: 3 generations/month
- **Premium**: 30 generations/month ($9)
- **Ultra Premium**: Unlimited ($19)

### Content Types
- `word_worksheet` - Word family worksheets
- `math_worksheet` - Math practice sheets
- `coloring_page` - Printable coloring pages
- `activity` - AI-generated Montessori activities

### Generation Flow
1. User requests generation → `ActivityGeneration` or `ContentGeneration`
2. AI processes request → Updates status to `processing`
3. Results saved → `GeneratedActivity` records created
4. Files generated → Stored in cloud storage
5. Status updated → `completed` or `failed`

## Architecture Notes

### Database Design Principles
- **CUID IDs**: For distributed system compatibility
- **Soft Deletes**: User data recoverable via `deletedAt`
- **JSON Fields**: Flexible parameters without schema changes
- **Array Fields**: Native PostgreSQL arrays for lists
- **Status Tracking**: Consistent status fields across models

### Performance Optimizations
- Indexed fields for common queries
- Dedicated search index table
- Denormalized data where appropriate
- Connection pooling configured

### Security Measures
- Passwords hashed with bcrypt
- Role-based access control
- Audit trails via AdminAction
- Sensitive data field mapping

## Test Data

The seed script (`npm run db:seed`) creates:
- 4 users (1 admin, 3 regular users)
- Sample activity generations
- Various content types
- Collections and ratings
- Analytics data

### Test Accounts
- **Admin**: admin@montessori.app / admin123
- **Premium User**: sarah.johnson@email.com / password123
- **Free User**: michael.chen@email.com / password123

## Updating Documentation

When modifying the schema:
1. Update the Prisma schema file
2. Run migrations: `npm run migrate`
3. Update these documentation files
4. Test with seed data

## Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Arrays](https://www.postgresql.org/docs/current/arrays.html)
- [API Documentation](../API_DOCUMENTATION.md) *(to be created)*

---

*Last Updated: December 2024* 