import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed data creation...');

  // Clean existing data
  await prisma.userAnalytics.deleteMany();
  await prisma.contentEngagement.deleteMany();
  await prisma.contentRating.deleteMany();
  await prisma.contentFlag.deleteMany();
  await prisma.collectionItem.deleteMany();
  await prisma.userCollection.deleteMany();
  await prisma.contentGeneration.deleteMany();
  await prisma.generatedActivity.deleteMany();
  await prisma.activityGeneration.deleteMany();
  await prisma.usageTracking.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.emailVerificationToken.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.user.deleteMany();

  // 1. Create Users with realistic profiles
  const hashedPassword = await bcrypt.hash('password123', 12);
  
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@montessori.app',
      passwordHash: await bcrypt.hash('admin123', 12),
      emailVerified: true,
      role: 'admin',
      subscription: {
        create: {
          tier: 'ultra_premium',
          status: 'active',
          currentPeriodStart: new Date(),
          currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        }
      },
      usageTracking: {
        create: {
          monthYear: new Date().toISOString().slice(0, 7),
          generationCount: 47,
        }
      }
    }
  });

  const testUsers = await Promise.all([
    prisma.user.create({
      data: {
        email: 'sarah.johnson@email.com',
        passwordHash: hashedPassword,
        emailVerified: true,
        role: 'user',
        subscription: {
          create: {
            tier: 'premium',
            status: 'active',
            currentPeriodStart: new Date(),
            currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          }
        },
        usageTracking: {
          create: {
            monthYear: new Date().toISOString().slice(0, 7),
            generationCount: 6,
          }
        }
      }
    }),
    prisma.user.create({
      data: {
        email: 'michael.chen@email.com',
        passwordHash: hashedPassword,
        emailVerified: true,
        role: 'user',
        subscription: {
          create: {
            tier: 'free',
            status: 'active',
            currentPeriodStart: new Date(),
            currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          }
        },
        usageTracking: {
          create: {
            monthYear: new Date().toISOString().slice(0, 7),
            generationCount: 2,
          }
        }
      }
    }),
    prisma.user.create({
      data: {
        email: 'emily.rodriguez@email.com',
        passwordHash: hashedPassword,
        emailVerified: false,
        role: 'user',
        subscription: {
          create: {
            tier: 'free',
            status: 'active',
            currentPeriodStart: new Date(),
            currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          }
        },
        usageTracking: {
          create: {
            monthYear: new Date().toISOString().slice(0, 7),
            generationCount: 0,
          }
        }
      }
    })
  ]);

  console.log('✅ Created users and subscriptions');

  // 2. Create Activity Generations matching frontend displays
  const activityGenerations = [
    {
      userId: testUsers[0].id,
      householdItems: ['blocks', 'paper', 'crayons', 'cups', 'spoons'],
      childAge: 4,
      activityType: 'creative_arts',
      llmProvider: 'openai',
      status: 'completed',
      completedAt: new Date(),
      generatedActivities: [
        {
          activityNumber: 1,
          title: 'Rainbow Paper Sorting',
          description: 'Create a colorful learning experience by sorting colored papers by hue, developing color recognition and fine motor skills through hands-on exploration.',
          materialsNeeded: ['Colored paper (red, blue, yellow, green)', 'Small baskets or containers', 'Wooden blocks (optional)', 'Scissors (adult use)'],
          instructions: 'Cut colored paper into various shapes and sizes. Create 4-6 different color groups with multiple pieces in each color. Place small baskets or containers in a row on a table or mat.',
          learningObjectives: ['Color recognition', 'Fine motor skills', 'Sorting and classification'],
          estimatedDuration: '25 minutes',
          difficultyLevel: 'Easy',
          safetyNotes: 'Adult supervision required for scissors. Ensure paper pieces are large enough to prevent choking hazards.'
        },
        {
          activityNumber: 2,
          title: 'Block Tower Building Challenge',
          description: 'Encourage spatial reasoning and problem-solving by building increasingly complex structures with wooden blocks.',
          materialsNeeded: ['Wooden blocks', 'Measuring tape', 'Drawing paper'],
          instructions: 'Start with simple towers, then progress to bridges and more complex structures. Measure and record heights.',
          learningObjectives: ['Spatial reasoning', 'Problem solving', 'Planning skills'],
          estimatedDuration: '30 minutes',
          difficultyLevel: 'Medium',
          safetyNotes: 'Ensure stable building surface. Supervise to prevent blocks from falling on feet.'
        }
      ]
    },
    {
      userId: testUsers[1].id,
      householdItems: ['beans', 'containers', 'paper plates'],
      childAge: 3,
      activityType: 'math_logic',
      llmProvider: 'openai',
      status: 'completed',
      completedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      generatedActivities: [
        {
          activityNumber: 1,
          title: 'Bean Counting Adventure',
          description: 'Practice number recognition and counting skills using dried beans and containers.',
          materialsNeeded: ['Dried beans (various types)', 'Small containers', 'Number cards'],
          instructions: 'Place number cards next to containers. Help child count beans into each container matching the number.',
          learningObjectives: ['Number recognition', 'Counting skills', 'One-to-one correspondence'],
          estimatedDuration: '20 minutes',
          difficultyLevel: 'Easy',
          safetyNotes: 'Supervise to prevent choking. Use large beans for younger children.'
        }
      ]
    }
  ];

  for (const genData of activityGenerations) {
    const { generatedActivities, ...generation } = genData;
    const activityGen = await prisma.activityGeneration.create({
      data: generation
    });

    for (const activity of generatedActivities) {
      await prisma.generatedActivity.create({
        data: {
          ...activity,
          generationId: activityGen.id
        }
      });
    }
  }

  console.log('✅ Created activity generations');

  // 3. Create Content Generations (Worksheets)
  const contentGenerations = [
    // Word Family Worksheets
    {
      userId: testUsers[0].id,
      contentType: 'word_worksheet',
      generationMethod: 'template_based',
      parameters: {
        wordFamily: 'ook',
        words: ['book', 'cook', 'hook', 'look', 'took', 'shook'],
        layout: '3_column',
        includeImages: true
      },
      status: 'completed',
      filename: 'ook_family_worksheet.pdf',
      fileUrl: '/generated/worksheets/ook_family_worksheet.pdf',
      fileSize: 245760,
      pageCount: 1,
      difficultyLevel: 'beginner',
      targetAge: 5,
      completedAt: new Date()
    },
    {
      userId: testUsers[0].id,
      contentType: 'word_worksheet',
      generationMethod: 'template_based',
      parameters: {
        wordFamily: 'at',
        words: ['cat', 'hat', 'bat', 'rat', 'sat', 'mat'],
        layout: '3_column',
        includeImages: true
      },
      status: 'completed',
      filename: 'at_family_worksheet.pdf',
      fileUrl: '/generated/worksheets/at_family_worksheet.pdf',
      fileSize: 198432,
      pageCount: 1,
      difficultyLevel: 'beginner',
      targetAge: 4,
      completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    // Math Worksheets
    {
      userId: testUsers[1].id,
      contentType: 'math_worksheet',
      generationMethod: 'algorithmic',
      parameters: {
        mathType: 'addition',
        numberRange: [1, 10],
        problemCount: 8,
        includeImages: true,
        layout: '2x4_grid'
      },
      status: 'completed',
      filename: 'addition_1_10_worksheet.pdf',
      fileUrl: '/generated/worksheets/addition_1_10_worksheet.pdf',
      fileSize: 312896,
      pageCount: 1,
      difficultyLevel: 'beginner',
      targetAge: 5,
      completedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    },
    {
      userId: adminUser.id,
      contentType: 'coloring_page',
      generationMethod: 'ai_generated',
      parameters: {
        theme: 'animals',
        complexity: 'simple',
        ageAppropriate: true
      },
      status: 'completed',
      filename: 'animal_coloring_page.pdf',
      fileUrl: '/generated/coloring/animal_coloring_page.pdf',
      fileSize: 156789,
      pageCount: 1,
      difficultyLevel: 'easy',
      targetAge: 3,
      completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    }
  ];

  const createdContent = [];
  for (const content of contentGenerations) {
    const created = await prisma.contentGeneration.create({
      data: content
    });
    createdContent.push(created);
  }

  console.log('✅ Created content generations');

  // 4. Create User Collections
  const collections = [
    {
      userId: testUsers[0].id,
      name: 'My Favorite Activities',
      description: 'Activities that my kids love the most',
      isPublic: false
    },
    {
      userId: testUsers[0].id,
      name: 'Math Worksheets Collection',
      description: 'All our math practice worksheets',
      isPublic: true
    },
    {
      userId: testUsers[1].id,
      name: 'Rainy Day Activities',
      description: 'Indoor activities for when we can\'t go outside',
      isPublic: false
    },
    {
      userId: adminUser.id,
      name: 'Educational Word Games',
      description: 'Curated collection of word family worksheets',
      isPublic: true
    }
  ];

  const createdCollections = [];
  for (const collection of collections) {
    const created = await prisma.userCollection.create({
      data: collection
    });
    createdCollections.push(created);
  }

  // Add items to collections
  await prisma.collectionItem.createMany({
    data: [
      { collectionId: createdCollections[0].id, contentId: createdContent[0].id },
      { collectionId: createdCollections[0].id, contentId: createdContent[3].id },
      { collectionId: createdCollections[1].id, contentId: createdContent[2].id },
      { collectionId: createdCollections[3].id, contentId: createdContent[0].id },
      { collectionId: createdCollections[3].id, contentId: createdContent[1].id }
    ]
  });

  console.log('✅ Created user collections');

  // 5. Create Content Ratings and Engagement
  const ratings = [
    { contentId: createdContent[0].id, userId: testUsers[1].id, rating: 5, reviewText: 'My daughter loves this worksheet! Great for learning.' },
    { contentId: createdContent[1].id, userId: testUsers[1].id, rating: 4, reviewText: 'Good variety of words, easy to follow.' },
    { contentId: createdContent[2].id, userId: testUsers[0].id, rating: 5, reviewText: 'Perfect for my 5-year-old. Just the right difficulty level.' },
    { contentId: createdContent[3].id, userId: testUsers[0].id, rating: 4, reviewText: 'Beautiful coloring page, kept my toddler busy for 20 minutes!' }
  ];

  await prisma.contentRating.createMany({
    data: ratings
  });

  // Create content engagement data
  const engagements = [
    { contentId: createdContent[0].id, userId: testUsers[0].id, engagementType: 'view' },
    { contentId: createdContent[0].id, userId: testUsers[0].id, engagementType: 'download' },
    { contentId: createdContent[1].id, userId: testUsers[1].id, engagementType: 'view' },
    { contentId: createdContent[1].id, userId: testUsers[1].id, engagementType: 'download' },
    { contentId: createdContent[2].id, userId: testUsers[0].id, engagementType: 'view' },
    { contentId: createdContent[2].id, userId: testUsers[0].id, engagementType: 'download' },
    { contentId: createdContent[2].id, userId: testUsers[0].id, engagementType: 'share' }
  ];

  await prisma.contentEngagement.createMany({
    data: engagements
  });

  console.log('✅ Created content ratings and engagement');

  // 6. Create Analytics Data
  const analyticsData = [
    { userId: testUsers[0].id, eventType: 'activity_generated', eventData: { activityType: 'creative_arts', success: true } },
    { userId: testUsers[0].id, eventType: 'worksheet_created', eventData: { contentType: 'word_worksheet', wordFamily: 'ook' } },
    { userId: testUsers[1].id, eventType: 'login', eventData: { timestamp: new Date().toISOString() } },
    { userId: testUsers[1].id, eventType: 'subscription_viewed', eventData: { currentTier: 'free' } },
    { userId: adminUser.id, eventType: 'admin_dashboard_viewed', eventData: { section: 'overview' } }
  ];

  await prisma.userAnalytics.createMany({
    data: analyticsData
  });

  // Create system metrics for admin dashboard
  const systemMetrics = [
    { metricName: 'total_users', metricValue: 4, metricUnit: 'count' },
    { metricName: 'active_subscriptions', metricValue: 3, metricUnit: 'count' },
    { metricName: 'content_generated_today', metricValue: 12, metricUnit: 'count' },
    { metricName: 'avg_rating', metricValue: 4.5, metricUnit: 'stars' },
    { metricName: 'server_uptime', metricValue: 99.9, metricUnit: 'percent' }
  ];

  await prisma.systemMetric.createMany({
    data: systemMetrics
  });

  console.log('✅ Created analytics data');

  // 7. Create Revenue Analytics
  const revenueData = [
    {
      dateRecorded: new Date(),
      subscriptionTier: 'premium',
      newSubscriptions: 2,
      cancelledSubscriptions: 0,
      upgrades: 1,
      downgrades: 0,
      totalRevenue: 19.00,
      stripeFees: 0.88,
      netRevenue: 18.12
    },
    {
      dateRecorded: new Date(Date.now() - 24 * 60 * 60 * 1000),
      subscriptionTier: 'premium',
      newSubscriptions: 1,
      cancelledSubscriptions: 1,
      upgrades: 0,
      downgrades: 0,
      totalRevenue: 9.00,
      stripeFees: 0.56,
      netRevenue: 8.44
    }
  ];

  await prisma.revenueAnalytics.createMany({
    data: revenueData
  });

  console.log('✅ Created revenue analytics');

  console.log('🎉 Seed data creation completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`- Users: ${testUsers.length + 1} (including 1 admin)`);
  console.log(`- Activity Generations: ${activityGenerations.length}`);
  console.log(`- Content Generations: ${contentGenerations.length}`);
  console.log(`- User Collections: ${collections.length}`);
  console.log(`- Content Ratings: ${ratings.length}`);
  console.log(`- Analytics Events: ${analyticsData.length}`);
  console.log('\n🔐 Test Accounts:');
  console.log('Admin: admin@montessori.app / admin123');
  console.log('User: sarah.johnson@email.com / password123');
  console.log('User: michael.chen@email.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });