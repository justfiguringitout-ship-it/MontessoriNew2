import { PrismaClient } from '@prisma/client';
import { FileService } from '../file/FileService.js';
import { ContentValidationService } from '../validation/ContentValidationService.js';
import { UsageTrackingService } from '../usage/UsageTrackingService.js';

const prisma = new PrismaClient();

export class MathWorksheetService {
  constructor() {
    this.fileService = new FileService();
    this.validator = new ContentValidationService();
    this.usageTracker = new UsageTrackingService();

    // Age-appropriate number ranges
    this.numberRanges = {
      2: { min: 1, max: 3 },
      3: { min: 1, max: 5 },
      4: { min: 1, max: 10 },
      5: { min: 1, max: 15 },
      6: { min: 1, max: 20 },
      7: { min: 1, max: 50 },
      8: { min: 1, max: 100 }
    };

    // Problem count by difficulty
    this.problemCounts = {
      'beginner': 5,
      'medium': 8,
      'advanced': 10
    };

    // Visual aid options
    this.visualAids = {
      'apples': { emoji: '🍎', name: 'apple', plural: 'apples' },
      'stars': { emoji: '⭐', name: 'star', plural: 'stars' },
      'monkeys': { emoji: '🐵', name: 'monkey', plural: 'monkeys' }
    };
  }

  async generateMathWorksheet(request, userId) {
    try {
      console.log(`🧮 Generating math worksheet for user ${userId}`);

      // Validate request
      this.validateRequest(request);

      // Check usage limits
      const usageCheck = await this.usageTracker.checkUsageLimit(userId);
      if (!usageCheck.withinLimit) {
        throw new Error('Monthly usage limit exceeded. Please upgrade your subscription.');
      }

      // Generate worksheet content
      const worksheetData = await this.generateLocalMathWorksheet(request);

      // Validate generated content
      const validationResults = await this.validator.validateMathWorksheet(
        worksheetData, 
        { targetAge: request.age }
      );

      if (!validationResults.isValid) {
        throw new Error(`Worksheet validation failed: ${validationResults.errors.join(', ')}`);
      }

      // Save worksheet to storage
      const fileResult = await this.fileService.saveGeneratedContent(
        worksheetData,
        'math_worksheet',
        userId,
        {
          description: `${request.concept}_${request.difficulty}_age_${request.age}`,
          generationMethod: 'algorithmic',
          parameters: request,
          targetAge: request.age,
          concept: request.concept,
          difficultyLevel: request.difficulty,
          title: `Math Worksheet - ${this.formatConcept(request.concept)}`,
          instructions: worksheetData.instructions
        }
      );

      // Increment usage
      await this.usageTracker.incrementUsage(userId);

      console.log(`✅ Math worksheet generated successfully`);

      return {
        success: true,
        worksheetData,
        fileUrl: fileResult.fileUrl,
        fileName: fileResult.fileName,
        validationScore: validationResults.score,
        warnings: validationResults.warnings,
        suggestions: validationResults.suggestions
      };

    } catch (error) {
      console.error('❌ Math worksheet generation failed:', error);
      throw error;
    }
  }

  validateRequest(request) {
    const validConcepts = ['counting', 'addition', 'subtraction', 'patterns', 'geometry'];
    const validDifficulties = ['beginner', 'medium', 'advanced'];
    const validVisualAids = Object.keys(this.visualAids);

    if (!request.concept || !validConcepts.includes(request.concept)) {
      throw new Error(`Concept must be one of: ${validConcepts.join(', ')}`);
    }

    if (request.difficulty && !validDifficulties.includes(request.difficulty)) {
      throw new Error(`Difficulty must be one of: ${validDifficulties.join(', ')}`);
    }

    if (!request.age || request.age < 2 || request.age > 8) {
      throw new Error('Child age must be between 2 and 8 years');
    }

    if (request.visualAidType && !validVisualAids.includes(request.visualAidType)) {
      throw new Error(`Visual aid type must be one of: ${validVisualAids.join(', ')}`);
    }

    if (request.problemCount && (request.problemCount < 3 || request.problemCount > 15)) {
      throw new Error('Problem count must be between 3 and 15');
    }
  }

  async generateLocalMathWorksheet(request) {
    const {
      concept,
      age,
      difficulty = 'beginner',
      problemCount = this.problemCounts[difficulty] || 5,
      visualAids = true,
      visualAidType = 'apples'
    } = request;

    const numberRange = this.numberRanges[age];
    const visualAid = this.visualAids[visualAidType];

    let problems = [];
    let instructions = '';

    switch (concept) {
      case 'counting':
        problems = this.generateCountingProblems(numberRange, problemCount, visualAids, visualAid, age);
        instructions = `Count the ${visualAid.plural} and write the number.`;
        break;

      case 'addition':
        problems = this.generateAdditionProblems(numberRange, problemCount, visualAids, visualAid, difficulty);
        instructions = `Solve the addition problems. You can use the pictures to help you count.`;
        break;

      case 'subtraction':
        problems = this.generateSubtractionProblems(numberRange, problemCount, visualAids, visualAid, difficulty);
        instructions = `Solve the subtraction problems. Cross out the pictures you take away.`;
        break;

      case 'patterns':
        problems = this.generatePatternProblems(numberRange, problemCount, visualAid, difficulty);
        instructions = `Complete the patterns by drawing or writing what comes next.`;
        break;

      case 'geometry':
        problems = this.generateGeometryProblems(problemCount, age, difficulty);
        instructions = `Look at the shapes and answer the questions.`;
        break;

      default:
        throw new Error(`Unsupported math concept: ${concept}`);
    }

    return {
      concept,
      age,
      difficulty,
      problems,
      instructions,
      includeAnswerKey: true,
      visualAidType: visualAids ? visualAidType : null,
      metadata: {
        generatedAt: new Date().toISOString(),
        totalProblems: problems.length,
        numberRange: `${numberRange.min}-${numberRange.max}`
      }
    };
  }

  generateCountingProblems(numberRange, problemCount, useVisuals, visualAid, age) {
    const problems = [];
    
    for (let i = 0; i < problemCount; i++) {
      const count = this.randomBetween(numberRange.min, numberRange.max);
      
      let visualElements = '';
      if (useVisuals) {
        // For younger children, use more visual elements
        if (age <= 4) {
          visualElements = visualAid.emoji.repeat(count);
        } else {
          // For older children, mix of visual and text
          visualElements = count <= 5 ? 
            visualAid.emoji.repeat(count) : 
            `${count} ${count === 1 ? visualAid.name : visualAid.plural}`;
        }
      }

      problems.push({
        question: `Count the ${visualAid.plural}:`,
        visualElements,
        answer: count,
        type: 'counting'
      });
    }

    return problems;
  }

  generateAdditionProblems(numberRange, problemCount, useVisuals, visualAid, difficulty) {
    const problems = [];
    
    for (let i = 0; i < problemCount; i++) {
      let num1, num2;
      
      // Adjust complexity based on difficulty
      switch (difficulty) {
        case 'beginner':
          num1 = this.randomBetween(1, Math.min(5, numberRange.max));
          num2 = this.randomBetween(1, Math.min(5, numberRange.max - num1));
          break;
        case 'medium':
          num1 = this.randomBetween(1, Math.floor(numberRange.max * 0.6));
          num2 = this.randomBetween(1, numberRange.max - num1);
          break;
        case 'advanced':
          num1 = this.randomBetween(1, numberRange.max);
          num2 = this.randomBetween(1, Math.min(numberRange.max - num1, numberRange.max));
          break;
      }

      let visualElements = '';
      if (useVisuals && (num1 + num2) <= 10) {
        visualElements = `${visualAid.emoji.repeat(num1)} + ${visualAid.emoji.repeat(num2)}`;
      }

      problems.push({
        question: `${num1} + ${num2} = ?`,
        visualElements,
        answer: num1 + num2,
        type: 'addition'
      });
    }

    return problems;
  }

  generateSubtractionProblems(numberRange, problemCount, useVisuals, visualAid, difficulty) {
    const problems = [];
    
    for (let i = 0; i < problemCount; i++) {
      let total, subtract;
      
      switch (difficulty) {
        case 'beginner':
          total = this.randomBetween(2, Math.min(8, numberRange.max));
          subtract = this.randomBetween(1, total - 1);
          break;
        case 'medium':
          total = this.randomBetween(3, Math.floor(numberRange.max * 0.8));
          subtract = this.randomBetween(1, total - 1);
          break;
        case 'advanced':
          total = this.randomBetween(5, numberRange.max);
          subtract = this.randomBetween(1, total);
          break;
      }

      let visualElements = '';
      if (useVisuals && total <= 10) {
        const remaining = visualAid.emoji.repeat(total - subtract);
        const crossed = '❌'.repeat(subtract);
        visualElements = `${remaining}${crossed}`;
      }

      problems.push({
        question: `${total} - ${subtract} = ?`,
        visualElements,
        answer: total - subtract,
        type: 'subtraction'
      });
    }

    return problems;
  }

  generatePatternProblems(numberRange, problemCount, visualAid, difficulty) {
    const problems = [];
    
    for (let i = 0; i < problemCount; i++) {
      const patternType = this.randomChoice(['number', 'visual', 'mixed']);
      
      switch (patternType) {
        case 'number':
          problems.push(this.generateNumberPattern(numberRange, difficulty));
          break;
        case 'visual':
          problems.push(this.generateVisualPattern(visualAid, difficulty));
          break;
        case 'mixed':
          problems.push(this.generateMixedPattern(numberRange, visualAid, difficulty));
          break;
      }
    }

    return problems;
  }

  generateNumberPattern(numberRange, difficulty) {
    const patterns = {
      'beginner': [
        () => [1, 2, 3, 4, '?'], // counting up
        () => [2, 4, 6, 8, '?'], // even numbers
      ],
      'medium': [
        () => [1, 3, 5, 7, '?'], // odd numbers
        () => [10, 8, 6, 4, '?'], // counting down by 2
        () => [2, 4, 8, 16, '?'], // doubling
      ],
      'advanced': [
        () => [1, 4, 7, 10, '?'], // add 3
        () => [20, 15, 10, 5, '?'], // subtract 5
        () => [1, 1, 2, 3, 5, '?'], // Fibonacci
      ]
    };

    const patternGenerators = patterns[difficulty] || patterns['beginner'];
    const generator = this.randomChoice(patternGenerators);
    const pattern = generator();
    const answer = this.calculatePatternAnswer(pattern);

    return {
      question: `What comes next in this pattern?`,
      visualElements: pattern.slice(0, -1).join(', ') + ', ___',
      answer: answer,
      type: 'pattern'
    };
  }

  generateVisualPattern(visualAid, difficulty) {
    const shapes = ['🔴', '🔵', '🟢', '🟡'];
    let pattern, answer;

    switch (difficulty) {
      case 'beginner':
        pattern = [visualAid.emoji, '🔴', visualAid.emoji, '🔴', '?'];
        answer = visualAid.emoji;
        break;
      case 'medium':
        pattern = ['🔴', '🔴', '🔵', '🔴', '🔴', '🔵', '?'];
        answer = '🔴';
        break;
      case 'advanced':
        pattern = ['🔴', '🔵', '🔵', '🟢', '🔵', '🔵', '?'];
        answer = '🟢';
        break;
    }

    return {
      question: `What shape comes next?`,
      visualElements: pattern.slice(0, -1).join(' ') + ' ___',
      answer: answer,
      type: 'pattern'
    };
  }

  generateMixedPattern(numberRange, visualAid, difficulty) {
    const patterns = [
      {
        pattern: [1, visualAid.emoji, 2, visualAid.emoji, 3, '?'],
        answer: visualAid.emoji,
        description: 'number, picture, number, picture...'
      }
    ];

    const chosen = this.randomChoice(patterns);
    return {
      question: `What comes next?`,
      visualElements: chosen.pattern.slice(0, -1).join(' ') + ' ___',
      answer: chosen.answer,
      type: 'pattern'
    };
  }

  generateGeometryProblems(problemCount, age, difficulty) {
    const problems = [];
    const shapes = {
      basic: ['circle', 'square', 'triangle'],
      advanced: ['rectangle', 'oval', 'diamond', 'pentagon', 'hexagon']
    };

    const shapeEmojis = {
      circle: '⭕',
      square: '⬜',
      triangle: '🔺',
      rectangle: '📱',
      oval: '🥚',
      diamond: '💎',
      pentagon: '🏠',
      hexagon: '⬡'
    };

    for (let i = 0; i < problemCount; i++) {
      const availableShapes = age <= 5 ? shapes.basic : [...shapes.basic, ...shapes.advanced];
      const shape = this.randomChoice(availableShapes);
      const emoji = shapeEmojis[shape] || '⭕';

      const problemTypes = [
        {
          question: `How many sides does a ${shape} have?`,
          visualElements: emoji,
          answer: this.getShapeSides(shape),
          type: 'geometry'
        },
        {
          question: `What shape is this?`,
          visualElements: emoji,
          answer: shape,
          type: 'geometry'
        }
      ];

      problems.push(this.randomChoice(problemTypes));
    }

    return problems;
  }

  // Helper methods
  randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  calculatePatternAnswer(pattern) {
    // Simple pattern detection for common sequences
    const numbers = pattern.slice(0, -1).filter(x => typeof x === 'number');
    
    if (numbers.length >= 2) {
      const diff = numbers[1] - numbers[0];
      // Check if it's an arithmetic sequence
      if (numbers.length >= 3 && numbers[2] - numbers[1] === diff) {
        return numbers[numbers.length - 1] + diff;
      }
    }

    // Default fallback
    return numbers[numbers.length - 1] + 1;
  }

  getShapeSides(shape) {
    const sides = {
      circle: 0,
      square: 4,
      triangle: 3,
      rectangle: 4,
      oval: 0,
      diamond: 4,
      pentagon: 5,
      hexagon: 6
    };
    return sides[shape] || 0;
  }

  formatConcept(concept) {
    return concept.charAt(0).toUpperCase() + concept.slice(1);
  }

  // Get worksheet configuration for admin/analytics
  async getWorksheetConfig(concept, age) {
    try {
      const config = await prisma.mathGenerationConfig.findFirst({
        where: {
          mathType: concept,
          ageRangeMin: { lte: age },
          ageRangeMax: { gte: age },
          isActive: true
        }
      });

      if (config) {
        return {
          name: config.name,
          problemCount: config.problemCount,
          numberRange: {
            min: config.numberRangeMin,
            max: config.numberRangeMax
          },
          includeImages: config.includeImages,
          layoutTemplate: config.layoutTemplate
        };
      }

      // Default config if none found in database
      return {
        name: `Default ${concept} config`,
        problemCount: this.problemCounts['beginner'],
        numberRange: this.numberRanges[age],
        includeImages: true,
        layoutTemplate: 'standard'
      };

    } catch (error) {
      console.error('Failed to get worksheet config:', error);
      return null;
    }
  }

  // Admin method to create/update worksheet configurations
  async updateWorksheetConfig(configData) {
    try {
      const config = await prisma.mathGenerationConfig.upsert({
        where: {
          id: configData.id || 'new'
        },
        update: {
          name: configData.name,
          mathType: configData.mathType,
          ageRangeMin: configData.ageRangeMin,
          ageRangeMax: configData.ageRangeMax,
          problemCount: configData.problemCount,
          numberRangeMin: configData.numberRangeMin,
          numberRangeMax: configData.numberRangeMax,
          includeImages: configData.includeImages,
          layoutTemplate: configData.layoutTemplate,
          isActive: configData.isActive
        },
        create: {
          name: configData.name,
          mathType: configData.mathType,
          ageRangeMin: configData.ageRangeMin,
          ageRangeMax: configData.ageRangeMax,
          problemCount: configData.problemCount,
          numberRangeMin: configData.numberRangeMin,
          numberRangeMax: configData.numberRangeMax,
          includeImages: configData.includeImages,
          layoutTemplate: configData.layoutTemplate,
          isActive: configData.isActive
        }
      });

      return config;
    } catch (error) {
      console.error('Failed to update worksheet config:', error);
      throw error;
    }
  }
}