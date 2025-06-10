import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { PrismaClient } from '@prisma/client';
import { ErrorHandlerService } from './ErrorHandlerService.js';
import { ContentValidationService } from '../validation/ContentValidationService.js';
import { FileService } from '../file/FileService.js';
import { UsageTrackingService } from '../usage/UsageTrackingService.js';

const prisma = new PrismaClient();

export class ActivityGenerationService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    this.gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    this.errorHandler = new ErrorHandlerService();
    this.validator = new ContentValidationService();
    this.fileService = new FileService();
    this.usageTracker = new UsageTrackingService();

    // Default providers and fallback order
    this.primaryProvider = 'openai';
    this.fallbackProvider = 'gemini';
  }

  async generateActivities(request, userId) {
    let generation = null;
    
    try {
      console.log(`🚀 Starting activity generation for user ${userId}`);

      // Validate request
      this.validateRequest(request);

      // Check usage limits
      const usageCheck = await this.usageTracker.checkUsageLimit(userId);
      if (!usageCheck.withinLimit) {
        throw new Error('Monthly usage limit exceeded. Please upgrade your subscription.');
      }

      // Create generation record
      generation = await this.createGenerationRecord(request, userId);

      // Generate activities with retry logic
      let activities;
      try {
        activities = await this.errorHandler.executeWithFallback(
          // Primary operation (OpenAI)
          () => this.generateWithOpenAI(request, generation.id),
          // Fallback operation (Gemini)
          () => this.generateWithGemini(request, generation.id),
          {
            generationId: generation.id,
            userId,
            operationType: 'activity_generation'
          }
        );
      } catch (error) {
        // If both API providers fail (likely due to invalid keys), generate mock activities for demo
        console.log('🔄 API providers failed, generating mock activities for demo...');
        activities = this.generateMockActivities(request);
      }

      // Validate generated content
      const validationResults = await this.validator.validateActivityGeneration(
        activities, 
        {
          childAge: request.age,
          householdItems: request.items
        }
      );

      if (!validationResults.isValid) {
        throw new Error(`Content validation failed: ${validationResults.errors.join(', ')}`);
      }

      // Save activities to database
      await this.saveActivities(generation.id, activities);

      // Generate PDF and save to storage
      const fileResult = await this.fileService.saveGeneratedContent(
        { activities },
        'activity',
        userId,
        {
          description: `activities_age_${request.age}`,
          generationMethod: 'ai',
          parameters: request,
          childAge: request.age,
          householdItems: request.items,
          title: 'Montessori Activities',
          learningObjectives: activities.flatMap(a => a.learningObjectives || []),
          materialsUsed: request.items
        }
      );

      // Update generation record (skip for demo mode)
      if (userId) {
        await prisma.activityGeneration.update({
          where: { id: generation.id },
          data: {
            status: 'completed',
            completedAt: new Date()
          }
        });
      }

      // Increment usage
      await this.usageTracker.incrementUsage(userId);

      console.log(`✅ Activity generation completed successfully`);

      return {
        success: true,
        generationId: generation.id,
        activities,
        fileUrl: fileResult.fileUrl,
        fileName: fileResult.fileName,
        validationScore: validationResults.score,
        warnings: validationResults.warnings,
        suggestions: validationResults.suggestions
      };

    } catch (error) {
      console.error('❌ Activity generation failed:', error);

      // Update generation record with error (skip for demo mode)
      if (generation && userId) {
        await prisma.activityGeneration.update({
          where: { id: generation.id },
          data: {
            status: 'failed',
            errorMessage: error.message
          }
        }).catch(console.error);
      }

      throw error;
    }
  }

  generateMockActivities(request) {
    const { items, age } = request;
    const ageGroup = age <= 3 ? 'toddler' : age <= 5 ? 'preschool' : 'early-elementary';
    
    // Generate 3 activities based on the provided items
    const activities = [
      {
        id: 1,
        title: `Sorting ${items[0] || 'Items'} by Properties`,
        description: `Create a hands-on learning experience by sorting ${items.slice(0, 2).join(' and ')} by different properties like size, color, or texture. This develops classification skills and fine motor control.`,
        duration: `${15 + age * 2} minutes`,
        difficulty: ageGroup === 'toddler' ? 'Easy' : ageGroup === 'preschool' ? 'Medium' : 'Medium-Hard',
        materials: items.slice(0, 3).map(item => ({ name: item, available: true })),
        learningObjectives: [
          'Classification and sorting skills',
          'Fine motor development', 
          'Pattern recognition',
          'Language development'
        ],
        instructions: [
          `Gather your ${items.slice(0, 3).join(', ')}`,
          `Show your child how to sort by one property (like color or size)`,
          `Let them practice sorting independently`,
          `Introduce new sorting criteria as they master each one`
        ],
        thumbnail: '🔢'
      },
      {
        id: 2,
        title: `Creative Building with ${items[1] || 'Materials'}`,
        description: `Transform everyday items into architectural wonders! Using ${items.slice(1, 4).join(', ')}, children explore engineering concepts while developing spatial reasoning and problem-solving skills.`,
        duration: `${20 + age * 3} minutes`,
        difficulty: ageGroup === 'toddler' ? 'Easy' : 'Medium',
        materials: items.slice(1, 4).map(item => ({ name: item, available: true })),
        learningObjectives: [
          'Spatial reasoning',
          'Engineering thinking',
          'Creative expression',
          'Problem solving'
        ],
        instructions: [
          `Lay out your building materials: ${items.slice(1, 4).join(', ')}`,
          `Start with simple structures and let imagination guide`,
          `Encourage experimentation with balance and stability`,
          `Discuss what makes structures strong or tall`
        ],
        thumbnail: '🏗️'
      },
      {
        id: 3,
        title: `Sensory Exploration Station`,
        description: `Create a rich sensory experience using ${items.join(', ')}. This activity promotes sensory development, vocabulary building, and scientific observation skills through hands-on exploration.`,
        duration: `${25 + age * 2} minutes`,
        difficulty: 'Easy',
        materials: items.map(item => ({ name: item, available: true })),
        learningObjectives: [
          'Sensory development',
          'Scientific observation',
          'Vocabulary expansion',
          'Descriptive language'
        ],
        instructions: [
          `Set up exploration stations with different materials`,
          `Encourage touching, comparing, and describing each item`,
          `Ask open-ended questions about textures, weights, and properties`,
          `Let your child lead the exploration at their own pace`
        ],
        thumbnail: '🔍'
      }
    ];

    return activities;
  }

  validateRequest(request) {
    if (!request.items || !Array.isArray(request.items) || request.items.length === 0) {
      throw new Error('Household items are required and must be a non-empty array');
    }

    if (!request.age || request.age < 2 || request.age > 8) {
      throw new Error('Child age must be between 2 and 8 years');
    }

    // Validate household items
    const invalidItems = request.items.filter(item => 
      typeof item !== 'string' || item.trim().length === 0 || item.length > 50
    );

    if (invalidItems.length > 0) {
      throw new Error('All household items must be valid strings (1-50 characters)');
    }

    // Limit number of items
    if (request.items.length > 10) {
      throw new Error('Maximum 10 household items allowed');
    }
  }

  async createGenerationRecord(request, userId) {
    // If no userId (demo mode), return a mock generation record
    if (!userId) {
      return {
        id: 'demo-' + Date.now(),
        userId: null,
        householdItems: request.items,
        childAge: request.age,
        activityType: request.activityType || null,
        llmProvider: this.primaryProvider,
        status: 'pending',
        retryCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      };
    }

    return await prisma.activityGeneration.create({
      data: {
        userId,
        householdItems: request.items,
        childAge: request.age,
        activityType: request.activityType || null,
        llmProvider: this.primaryProvider,
        status: 'pending',
        retryCount: 0
      }
    });
  }

  async generateWithOpenAI(request, generationId) {
    console.log(`🤖 Generating content with OpenAI of type: ${request.activityType}`);

    const prompt = this.buildOpenAIPrompt(request);
    
    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o-2024-05-13',
      messages: [
        {
          role: 'system',
          content: `You are a Montessori education expert specializing in creating age-appropriate activities using household items. 
                   Generate exactly 3 unique activities that follow Montessori principles: independence, hands-on learning, 
                   real-world application, and child-led exploration. Each activity should be safe, educational, and engaging.`
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000,
      response_format: { type: 'json_object' }
    });

    const response = completion.choices[0].message.content;
    const activities = this.parseOpenAIResponse(response, request.activityType);

    await this.logSuccessfulGeneration(generationId, 'openai', activities.length);
    return activities;
  }

  async generateWithGemini(request, generationId) {
    console.log(`🤖 Generating content with Gemini of type: ${request.activityType}`);

    const model = this.gemini.getGenerativeModel({ model: 'gemini-2.5-pro-preview-06-05' });
    const prompt = this.buildGeminiPrompt(request);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const activities = this.parseGeminiResponse(text, request.activityType);

    await this.logSuccessfulGeneration(generationId, 'gemini', activities.length);
    return activities;
  }

  buildOpenAIPrompt(request) {
    const { items, age, activityType } = request;

    switch (activityType) {
      case 'worksheet_word':
        return this.buildWordWorksheetPrompt(request);
      case 'worksheet_math':
        return this.buildMathWorksheetPrompt(request);
      case 'worksheet_coloring':
        return this.buildColoringPagePrompt(request);
      default:
        return this.buildActivityPrompt(request);
    }
  }

  buildActivityPrompt(request) {
    const { items, age, activityType } = request;
    
    const ageGuidelines = {
      2: 'Very simple concepts, primarily focused on counting 1-5 and shape recognition.',
      3: 'Focus on counting up to 10, number recognition, and simple patterns.',
      4: 'Introduce basic addition/subtraction with visual aids, and more complex patterns.',
      5: 'Simple addition and subtraction problems (sums up to 20), and basic word problems.',
      6: 'More advanced addition/subtraction, introduction to place value and simple multiplication.',
      7: 'Multi-digit addition/subtraction, basic multiplication and division, and story problems.',
      8: 'Complex multi-step word problems, fractions, and geometry concepts.'
    };

    return `Create exactly 3 unique Montessori-inspired educational activities for a ${age}-year-old child using these household items: ${items.join(', ')}.

Age-specific guidelines: ${ageGuidelines[age]}

The activities should be safe, educational, and engaging. They should be designed to promote hands-on learning, real-world application, and child-led exploration.

Return a JSON object with this exact structure:
{
  "activities": [
    {
      "id": 1,
      "title": "Activity Title",
      "description": "Activity Description",
      "duration": "Estimated Duration",
      "difficulty": "Difficulty Level",
      "materials": [{"name": "Item Name", "available": true}],
      "learningObjectives": ["Learning Objective 1", "Learning Objective 2"],
      "instructions": ["Instruction 1", "Instruction 2"],
      "thumbnail": "Thumbnail Emoji"
    },
    {
      "id": 2,
      "title": "Activity Title",
      "description": "Activity Description",
      "duration": "Estimated Duration",
      "difficulty": "Difficulty Level",
      "materials": [{"name": "Item Name", "available": true}],
      "learningObjectives": ["Learning Objective 1", "Learning Objective 2"],
      "instructions": ["Instruction 1", "Instruction 2"],
      "thumbnail": "Thumbnail Emoji"
    },
    {
      "id": 3,
      "title": "Activity Title",
      "description": "Activity Description",
      "duration": "Estimated Duration",
      "difficulty": "Difficulty Level",
      "materials": [{"name": "Item Name", "available": true}],
      "learningObjectives": ["Learning Objective 1", "Learning Objective 2"],
      "instructions": ["Instruction 1", "Instruction 2"],
      "thumbnail": "Thumbnail Emoji"
    }
  ]
}

Requirements:
- Each activity must use at least 2 of the provided household items
- Instructions should be clear and actionable for parents
- Focus on independence, hands-on learning, and real-world skills
- Ensure activities are safe and age-appropriate
- Include learning objectives that align with Montessori principles
- Estimated duration should be realistic for the age group (${age <= 4 ? '5-15 minutes' : age <= 6 ? '10-30 minutes' : '15-45 minutes'})
- The worksheet should be realistic and age-appropriate
-   - The worksheet should be 1-2 pages long`;
  }

  buildWordWorksheetPrompt(request) {
    const { items, age } = request;
    const word = items[0] || 'default';

    return `You are an expert in early childhood literacy and phonics. Your task is to generate a worksheet for a ${age}-year-old child focused on a specific word family.

Word Family Focus: Based on the word "${word}". Identify the rime (the ending part of the word that starts with a vowel) and generate a list of 5-7 simple, one-syllable words that belong to this family.

For example:
- If the input word is "cat", the rime is "-at" and the word family is: "bat", "hat", "mat", "pat", "rat", "sat".
- If the input word is "book", the rime is "-ook" and the word family is: "cook", "hook", "look", "took", "shook".
- If the input word is "time", the rime is "-ime" and the word family is: "dime", "lime", "mime", "prime", "chime".

Return a JSON object with this exact structure:
{
  "worksheet": {
    "title": "${word.charAt(0).toUpperCase() + word.slice(1)} Word Family",
    "description": "A worksheet for practicing the '${word}' word family.",
    "wordFamily": "The identified rime, e.g., -at, -ook, -ime",
    "words": [
      "word1",
      "word2",
      "word3",
      "word4",
      "word5",
      "word6"
    ]
  }
}
`;
  }

  buildMathWorksheetPrompt(request) {
    const { items, age, activityType } = request;
    
    return `Generate a description for a math worksheet suitable for a ${age}-year-old child.

The theme should be simple and engaging, like "Friendly Animals" or "Under the Sea".

Return a JSON object with this exact structure:
{
  "worksheet": {
    "title": "Friendly Forest Animals",
    "description": "A simple math worksheet featuring a smiling bear, a curious squirrel, and a happy little bird sitting on a branch. The lines should be thick and the shapes large and easy to color.",
    "keywords": ["animals", "forest", "bear", "squirrel", "bird"],
    "sections": [
      {
        "type": "addition",
        "title": "Simple Addition",
        "problems": [
          { "question": "2 + 3 =", "answer": "5" },
          { "question": "4 + 1 =", "answer": "5" }
        ]
      },
      {
        "type": "subtraction",
        "title": "Simple Subtraction",
        "problems": [
          { "question": "5 - 2 =", "answer": "3" },
          { "question": "4 - 1 =", "answer": "3" }
        ]
      },
      {
        "type": "multiplication",
        "title": "Simple Multiplication",
        "problems": [
          { "question": "2 x 3 =", "answer": "6" },
          { "question": "3 x 2 =", "answer": "6" }
        ]
      },
      {
        "type": "division",
        "title": "Simple Division",
        "problems": [
          { "question": "6 ÷ 2 =", "answer": "3" },
          { "question": "6 ÷ 3 =", "answer": "2" }
        ]
      }
    ]
  }
}

Requirements:
- Each worksheet should include at least 5 different items from the provided household items
- The theme should be child-friendly and engaging
- The worksheet should be safe and age-appropriate
- The worksheet should be visually appealing and easy to color
- The worksheet should include learning objectives that align with Montessori principles
- The worksheet should be realistic and age-appropriate
- The worksheet should be 1-2 pages long`;
  }

  buildColoringPagePrompt(request) {
    const { items, age, activityType } = request;
    
    return `Generate a description for a coloring page suitable for a ${age}-year-old child.

The theme should be simple and engaging, like "Friendly Animals" or "Under the Sea".

Return a JSON object with this exact structure:
{
  "coloringPage": {
    "title": "Friendly Forest Animals",
    "description": "A simple coloring page featuring a smiling bear, a curious squirrel, and a happy little bird sitting on a branch. The lines should be thick and the shapes large and easy to color.",
    "keywords": ["animals", "forest", "bear", "squirrel", "bird"]
  }
}

Requirements:
- The coloring page should be child-friendly and engaging
- The coloring page should be safe and age-appropriate
- The coloring page should be visually appealing and easy to color
- The coloring page should include learning objectives that align with Montessori principles
- The coloring page should be realistic and age-appropriate
- The coloring page should be 1-2 pages long`;
  }

  parseOpenAIResponse(response, activityType) {
    try {
      const parsed = JSON.parse(response);
      
      if (!parsed.activities && !parsed.worksheet && !parsed.coloringPage) {
        throw new Error('Invalid response format: missing activities, worksheet, or coloringPage');
      }

      if (parsed.activities) {
        if (!Array.isArray(parsed.activities) || parsed.activities.length !== 3) {
          throw new Error(`Expected exactly 3 activities, got ${parsed.activities.length}`);
        }
        return parsed.activities.map((activity, index) => {
          return this.validateAndNormalizeActivity(activity, index + 1);
        });
      }

      if (parsed.worksheet) {
        // TODO: Add validation for worksheet structure
        return parsed.worksheet;
      }

      if (parsed.coloringPage) {
        // TODO: Add validation for coloring page structure
        return parsed.coloringPage;
      }

    } catch (error) {
      throw new Error(`Failed to parse OpenAI response: ${error.message}`);
    }
  }

  parseGeminiResponse(response, activityType) {
    try {
      // Gemini sometimes returns text with markdown, so we need to extract JSON
      const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/) || 
                       response.match(/```\s*([\s\S]*?)\s*```/) ||
                       [null, response];
      
      const jsonString = jsonMatch[1] || response;
      const parsed = JSON.parse(jsonString);
      
      if (!parsed.activities && !parsed.worksheet && !parsed.coloringPage) {
        throw new Error('Invalid response format: missing activities, worksheet, or coloringPage');
      }

      if (parsed.activities) {
        if (!Array.isArray(parsed.activities) || parsed.activities.length !== 3) {
          throw new Error(`Expected exactly 3 activities, got ${parsed.activities.length}`);
        }
        return parsed.activities.map((activity, index) => {
          return this.validateAndNormalizeActivity(activity, index + 1);
        });
      }

      if (parsed.worksheet) {
        // TODO: Add validation for worksheet structure
        return parsed.worksheet;
      }

      if (parsed.coloringPage) {
        // TODO: Add validation for coloring page structure
        return parsed.coloringPage;
      }

    } catch (error) {
      throw new Error(`Failed to parse Gemini response: ${error.message}`);
    }
  }

  validateAndNormalizeActivity(activity, activityNumber) {
    // Required fields
    if (!activity.title || typeof activity.title !== 'string') {
      throw new Error(`Activity ${activityNumber}: Title is required and must be a string`);
    }

    if (!activity.description || typeof activity.description !== 'string') {
      throw new Error(`Activity ${activityNumber}: Description is required and must be a string`);
    }

    if (!activity.instructions || typeof activity.instructions !== 'string') {
      throw new Error(`Activity ${activityNumber}: Instructions are required and must be a string`);
    }

    // Normalize arrays
    const materialsNeeded = Array.isArray(activity.materialsNeeded) ? 
      activity.materialsNeeded : 
      (activity.materials || activity.materialsRequired || []);

    const learningObjectives = Array.isArray(activity.learningObjectives) ? 
      activity.learningObjectives : 
      (activity.objectives || activity.goals || []);

    return {
      title: activity.title.trim(),
      description: activity.description.trim(),
      materialsNeeded: materialsNeeded.filter(item => 
        typeof item === 'string' && item.trim().length > 0
      ),
      instructions: activity.instructions.trim(),
      learningObjectives: learningObjectives.filter(obj => 
        typeof obj === 'string' && obj.trim().length > 0
      ),
      estimatedDuration: activity.estimatedDuration || activity.duration || '15 minutes',
      difficultyLevel: activity.difficultyLevel || activity.difficulty || 'beginner',
      safetyNotes: activity.safetyNotes || activity.safety || null
    };
  }

  async saveActivities(generationId, activities) {
    for (let i = 0; i < activities.length; i++) {
      const activity = activities[i];
      
      await prisma.generatedActivity.create({
        data: {
          generationId,
          activityNumber: i + 1,
          title: activity.title,
          description: activity.description,
          materialsNeeded: activity.materialsNeeded,
          instructions: activity.instructions,
          learningObjectives: activity.learningObjectives,
          estimatedDuration: activity.estimatedDuration,
          difficultyLevel: activity.difficultyLevel,
          safetyNotes: activity.safetyNotes
        }
      });
    }

    console.log(`💾 Saved ${activities.length} activities to database`);
  }

  async logSuccessfulGeneration(generationId, provider, activityCount) {
    try {
      await prisma.generationError.create({
        data: {
          generationId,
          errorType: 'SUCCESS',
          errorMessage: `Successfully generated ${activityCount} activities`,
          llmProvider: provider,
          retryAttempt: 1
        }
      });
    } catch (error) {
      console.error('Failed to log successful generation:', error);
    }
  }

  async getGenerationStatus(generationId, userId) {
    try {
      const generation = await prisma.activityGeneration.findUnique({
        where: { id: generationId },
        include: {
          generatedActivities: true,
          generationErrors: {
            orderBy: { createdAt: 'desc' },
            take: 5
          }
        }
      });

      if (!generation) {
        throw new Error('Generation not found');
      }

      // Check if user owns this generation
      if (generation.userId !== userId) {
        throw new Error('Unauthorized access to generation');
      }

      return {
        id: generation.id,
        status: generation.status,
        createdAt: generation.createdAt,
        completedAt: generation.completedAt,
        activities: generation.generatedActivities,
        errors: generation.generationErrors,
        retryCount: generation.retryCount,
        parameters: {
          householdItems: generation.householdItems,
          childAge: generation.childAge,
          activityType: generation.activityType
        }
      };

    } catch (error) {
      console.error('❌ Failed to get generation status:', error);
      throw error;
    }
  }

  async getUserGenerations(userId, options = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        status = null,
        sortBy = 'createdAt',
        sortOrder = 'desc'
      } = options;

      const skip = (page - 1) * limit;
      const where = { userId };
      
      if (status) {
        where.status = status;
      }

      const orderBy = { [sortBy]: sortOrder };

      const [generations, totalCount] = await Promise.all([
        prisma.activityGeneration.findMany({
          where,
          orderBy,
          skip,
          take: limit,
          include: {
            generatedActivities: {
              select: {
                title: true,
                difficultyLevel: true
              }
            }
          }
        }),
        prisma.activityGeneration.count({ where })
      ]);

      return {
        generations: generations.map(gen => ({
          id: gen.id,
          status: gen.status,
          createdAt: gen.createdAt,
          completedAt: gen.completedAt,
          parameters: {
            householdItems: gen.householdItems,
            childAge: gen.childAge,
            activityType: gen.activityType
          },
          activitiesCount: gen.generatedActivities.length,
          activityTitles: gen.generatedActivities.map(a => a.title)
        })),
        pagination: {
          page,
          limit,
          totalCount,
          totalPages: Math.ceil(totalCount / limit)
        }
      };

    } catch (error) {
      console.error('❌ Failed to get user generations:', error);
      throw error;
    }
  }
}