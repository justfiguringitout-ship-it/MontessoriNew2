import OpenAI from 'openai';
import { PrismaClient } from '@prisma/client';
import { ErrorHandlerService } from './ErrorHandlerService.js';
import { ContentValidationService } from '../validation/ContentValidationService.js';
import { FileService } from '../file/FileService.js';
import { UsageTrackingService } from '../usage/UsageTrackingService.js';
import { PDFGenerationService } from '../file/PDFGenerationService.js';
import { ActivityGenerationService } from './ActivityGenerationService.js';

const prisma = new PrismaClient();

export class WordFamilyService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    this.errorHandler = new ErrorHandlerService();
    this.validator = new ContentValidationService();
    this.fileService = new FileService();
    this.usageTracker = new UsageTrackingService();
    this.pdfService = new PDFGenerationService();
    this.activityService = new ActivityGenerationService();

    // Fallback word families for when API calls fail
    this.fallbackWordFamilies = {
      '-og': ['dog', 'log', 'cog', 'hog', 'fog'],
      '-at': ['cat', 'hat', 'bat', 'rat', 'mat'],
      '-an': ['can', 'man', 'ran', 'fan', 'pan'],
      '-op': ['top', 'hop', 'mop', 'pop', 'cop'],
      '-it': ['sit', 'hit', 'bit', 'fit', 'pit'],
      '-un': ['sun', 'run', 'fun', 'gun', 'bun'],
      '-ig': ['big', 'dig', 'fig', 'pig', 'wig'],
      '-ad': ['bad', 'sad', 'mad', 'had', 'dad'],
      '-ed': ['bed', 'red', 'led', 'fed', 'wed'],
      '-ug': ['bug', 'hug', 'mug', 'rug', 'tug']
    };
  }

  async generateWordFamilyWorksheet(request, userId) {
    try {
      console.log(`📝 Generating word family worksheet for user ${userId}`);

      // Validate request
      this.validateRequest(request);

      // Check usage limits
      const usageCheck = await this.usageTracker.checkUsageLimit(userId);
      if (!usageCheck.withinLimit) {
        throw new Error('Monthly usage limit exceeded. Please upgrade your subscription.');
      }

      // Generate word family with retry logic
      const wordFamilyData = await this.errorHandler.executeWithRetry(
        () => this.generateWordFamily(request),
        {
          userId,
          operationType: 'word_family_generation'
        }
      );

      // Validate generated content
      const validationResults = await this.validator.validateWordFamily(
        wordFamilyData,
        { targetAge: 5 } // Word families are typically for ages 4-6
      );

      if (!validationResults.isValid) {
        console.warn('Validation failed, using fallback data');
        // Use fallback data if validation fails
        const fallbackData = this.getFallbackWordFamily(request.seedWord);
        return await this.createWorksheetFromData(fallbackData, userId, request);
      }

      // Create worksheet
      return await this.createWorksheetFromData(wordFamilyData, userId, request);

    } catch (error) {
      console.error('❌ Word family generation failed:', error);
      
      // Try fallback data
      try {
        console.log('🔄 Using fallback word family data');
        const fallbackData = this.getFallbackWordFamily(request.seedWord);
        return await this.createWorksheetFromData(fallbackData, userId, request);
      } catch (fallbackError) {
        console.error('❌ Fallback also failed:', fallbackError);
        throw new Error(`Word family generation failed: ${error.message}`);
      }
    }
  }

  validateRequest(request) {
    if (request.seedWord) {
      if (typeof request.seedWord !== 'string' || request.seedWord.trim().length === 0) {
        throw new Error('Seed word must be a non-empty string');
      }

      if (request.seedWord.length > 20) {
        throw new Error('Seed word must be 20 characters or less');
      }

      // Check for inappropriate content
      const inappropriate = ['bad', 'damn', 'hell', 'stupid'];
      if (inappropriate.some(word => request.seedWord.toLowerCase().includes(word))) {
        throw new Error('Seed word contains inappropriate content');
      }
    }

    if (typeof request.isRandom !== 'boolean') {
      request.isRandom = false; // Default to false
    }
  }

  async generateWordFamily(request) {
    const { seedWord, isRandom = false } = request;

    let prompt;
    if (isRandom) {
      prompt = 'Generate 5 simple words that belong to the same word family (rhyming pattern) suitable for 5-year-olds. Just return the 5 words separated by commas, nothing else.';
    } else {
      prompt = `Generate 5 simple words that rhyme with "${seedWord}" and belong to the same word family, suitable for 5-year-olds. Include "${seedWord}" as one of the 5 words. Just return the 5 words separated by commas, nothing else.`;
    }

    console.log(`🤖 Calling OpenAI for word family generation...`);

    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a children\'s education specialist. Generate simple, age-appropriate words for word family practice. Only return the requested words, nothing else.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 50
    });

    const response = completion.choices[0].message.content.trim();
    console.log(`📥 OpenAI response: ${response}`);

    // Parse the response
    const words = this.parseWordFamilyResponse(response);
    
    // Determine the word family pattern
    const family = this.determineWordFamily(words);

    return {
      words,
      family,
      seedWord: isRandom ? null : seedWord,
      isRandom
    };
  }

  parseWordFamilyResponse(response) {
    // Clean up the response and split by commas
    const words = response
      .toLowerCase()
      .replace(/[^\w\s,]/g, '') // Remove punctuation except commas
      .split(',')
      .map(word => word.trim())
      .filter(word => word.length > 0 && word.length <= 10) // Filter valid words
      .slice(0, 5); // Take only first 5 words

    if (words.length < 3) {
      throw new Error('Not enough valid words generated');
    }

    // Validate words are appropriate
    const validWords = words.filter(word => this.isValidWord(word));
    
    if (validWords.length < 3) {
      throw new Error('Not enough valid words after filtering');
    }

    return validWords;
  }

  isValidWord(word) {
    // Check if word is valid for children
    if (word.length < 2 || word.length > 8) return false;
    
    // Check if it's only letters
    if (!/^[a-z]+$/.test(word)) return false;
    
    // Check against inappropriate words
    const inappropriate = ['bad', 'damn', 'hell', 'hate', 'kill', 'dead'];
    if (inappropriate.includes(word)) return false;

    return true;
  }

  determineWordFamily(words) {
    if (words.length < 2) return '';

    // Find common ending pattern
    const endings = {};
    
    words.forEach(word => {
      for (let i = 2; i <= Math.min(4, word.length); i++) {
        const ending = word.slice(-i);
        endings[ending] = (endings[ending] || 0) + 1;
      }
    });

    // Find the most common ending that appears in at least 60% of words
    const threshold = Math.ceil(words.length * 0.6);
    const commonEndings = Object.entries(endings)
      .filter(([ending, count]) => count >= threshold)
      .sort((a, b) => b[1] - a[1]); // Sort by frequency

    if (commonEndings.length > 0) {
      return `-${commonEndings[0][0]}`;
    }

    // Fallback: use the ending of the first word
    return words[0].length >= 2 ? `-${words[0].slice(-2)}` : '';
  }

  getFallbackWordFamily(seedWord = null) {
    if (seedWord) {
      // Try to find a matching word family
      for (const [family, words] of Object.entries(this.fallbackWordFamilies)) {
        if (words.includes(seedWord.toLowerCase())) {
          return {
            words,
            family,
            seedWord,
            isRandom: false,
            isFallback: true
          };
        }
      }
    }

    // Use a random word family
    const families = Object.entries(this.fallbackWordFamilies);
    const [family, words] = families[Math.floor(Math.random() * families.length)];
    
    return {
      words,
      family,
      seedWord: seedWord || words[0],
      isRandom: !seedWord,
      isFallback: true
    };
  }

  async createWorksheetFromData(wordFamilyData, userId, request) {
    // Save worksheet to storage
    const fileResult = await this.fileService.saveGeneratedContent(
      wordFamilyData,
      'word_family',
      userId,
      {
        description: wordFamilyData.isRandom ? 
          `random_word_family_${wordFamilyData.family}` : 
          `word_family_${wordFamilyData.seedWord}`,
        generationMethod: wordFamilyData.isFallback ? 'fallback' : 'ai',
        parameters: request,
        targetAge: 5,
        concept: 'word_families',
        difficultyLevel: 'beginner',
        title: `Word Family Worksheet - ${wordFamilyData.family} Family`,
        learningObjectives: [
          'Recognize rhyming patterns',
          'Practice reading word families',
          'Develop phonemic awareness',
          'Build vocabulary skills'
        ]
      }
    );

    // Increment usage
    await this.usageTracker.incrementUsage(userId);

    console.log(`✅ Word family worksheet created successfully`);

    return {
      success: true,
      wordFamilyData,
      fileUrl: fileResult.fileUrl,
      fileName: fileResult.fileName,
      family: wordFamilyData.family,
      words: wordFamilyData.words,
      isFallback: wordFamilyData.isFallback || false
    };
  }

  // Admin methods for managing word family prompts
  async getWordPrompts() {
    try {
      return await prisma.wordGenerationPrompt.findMany({
        where: { isActive: true },
        orderBy: { createdAt: 'desc' }
      });
    } catch (error) {
      console.error('Failed to get word prompts:', error);
      return [];
    }
  }

  async createWordPrompt(promptData) {
    try {
      return await prisma.wordGenerationPrompt.create({
        data: {
          promptType: promptData.promptType,
          ageGroup: promptData.ageGroup,
          promptTemplate: promptData.promptTemplate,
          exampleOutput: promptData.exampleOutput,
          difficultyLevel: promptData.difficultyLevel,
          wordCount: promptData.wordCount,
          isActive: true
        }
      });
    } catch (error) {
      console.error('Failed to create word prompt:', error);
      throw error;
    }
  }

  async updateWordPrompt(promptId, promptData) {
    try {
      return await prisma.wordGenerationPrompt.update({
        where: { id: promptId },
        data: {
          ...promptData,
          updatedAt: new Date()
        }
      });
    } catch (error) {
      console.error('Failed to update word prompt:', error);
      throw error;
    }
  }

  // Analytics methods
  async getWordFamilyAnalytics(timeRange = '30d') {
    try {
      const since = new Date();
      switch (timeRange) {
        case '7d':
          since.setDate(since.getDate() - 7);
          break;
        case '30d':
          since.setDate(since.getDate() - 30);
          break;
        case '90d':
          since.setDate(since.getDate() - 90);
          break;
      }

      // Get generation statistics
      const stats = await prisma.contentGeneration.groupBy({
        by: ['parameters'],
        where: {
          contentType: 'word_family',
          createdAt: { gte: since }
        },
        _count: {
          id: true
        }
      });

      // Process statistics
      let randomCount = 0;
      let seedWordCount = 0;
      const popularSeedWords = {};

      stats.forEach(stat => {
        try {
          const params = stat.parameters;
          if (params.isRandom) {
            randomCount += stat._count.id;
          } else {
            seedWordCount += stat._count.id;
            if (params.seedWord) {
              popularSeedWords[params.seedWord] = 
                (popularSeedWords[params.seedWord] || 0) + stat._count.id;
            }
          }
        } catch (error) {
          console.error('Error processing parameter:', error);
        }
      });

      return {
        timeRange,
        totalGenerations: stats.reduce((sum, stat) => sum + stat._count.id, 0),
        randomGenerations: randomCount,
        seedWordGenerations: seedWordCount,
        popularSeedWords: Object.entries(popularSeedWords)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 10)
          .map(([word, count]) => ({ word, count }))
      };

    } catch (error) {
      console.error('Failed to get word family analytics:', error);
      return {
        timeRange,
        totalGenerations: 0,
        randomGenerations: 0,
        seedWordGenerations: 0,
        popularSeedWords: []
      };
    }
  }

  // Utility method for testing word families
  async testWordFamily(words) {
    try {
      const family = this.determineWordFamily(words);
      const validWords = words.filter(word => this.isValidWord(word));
      
      return {
        originalWords: words,
        validWords,
        detectedFamily: family,
        isValid: validWords.length >= 3,
        suggestions: validWords.length < 3 ? 
          'Need at least 3 valid words for a word family' : null
      };
    } catch (error) {
      return {
        originalWords: words,
        validWords: [],
        detectedFamily: '',
        isValid: false,
        error: error.message
      };
    }
  }

  /**
   * Generates a word family worksheet PDF.
   * @param {object} options - The options for worksheet generation.
   * @param {string} options.baseWord - The base word for the family (e.g., "cat").
   * @param {string} options.fontStyle - The font style for the worksheet (e.g., "Dotted Trace").
   * @param {number} [options.wordCount] - The number of words to generate.
   * @returns {Promise<Buffer>} A promise that resolves with the generated PDF as a Buffer.
   */
  async generateWorksheet({ baseWord, fontStyle, wordCount = 10 }) {
    try {
      // 1. Generate a list of related words using an AI prompt
      const wordList = await this.generateWordList(baseWord, wordCount);

      // 2. Generate tags based on the words
      const tags = await this.generateTags(baseWord, wordList);

      // 3. Create the PDF with the generated words
      const pdfBuffer = await this.createWorksheetPDF(baseWord, wordList, fontStyle);
      
      return { pdfBuffer, tags };
    } catch (error) {
      console.error('Error generating word family worksheet:', error);
      throw new Error('Failed to generate word family worksheet.');
    }
  }

  /**
   * Uses an AI service to generate a list of words belonging to the same family.
   * @private
   */
  async generateWordList(baseWord, wordCount) {
    const prompt = `Generate a list of ${wordCount} words that belong to the same word family as "${baseWord}". The words should be simple and appropriate for a child learning to read. Return only a comma-separated list.`;
    
    // This is a simplified call; in a real scenario, you might have a dedicated prompt/model for this.
    // Reusing activityService for its connection to the LLM.
    const response = await this.activityService.llmProvider.generateText(prompt);

    const wordList = response.split(',').map(word => word.trim());
    return wordList;
  }

  /**
   * Generates a list of relevant tags for the content.
   * @private
   */
  async generateTags(baseWord, wordList) {
    try {
      const prompt = `Based on the word family for "${baseWord}" which includes the words: ${wordList.join(', ')}, generate 3-5 relevant, single-word, lowercase tags for categorizing this educational content. Examples: phonics, reading, tracing, animals. Return only a comma-separated list.`;
      
      const response = await this.activityService.llmProvider.generateText(prompt);
      
      const tags = response.split(',').map(tag => tag.trim().toLowerCase());
      return tags;
    } catch (error) {
      console.error('Error generating tags, returning default tags.', error);
      return ['word-family', baseWord.toLowerCase()];
    }
  }

  /**
   * Creates the PDF document for the worksheet.
   * @private
   */
  async createWorksheetPDF(baseWord, wordList, fontStyle) {
    const pdfDoc = await this.pdfService.createNewPDF();
    const page = this.pdfService.addPage(pdfDoc);

    // TODO: Implement logic to load custom fonts based on fontStyle
    const font = await this.pdfService.embedFont(pdfDoc); // Using standard font for now

    const { width, height } = page.getSize();
    let y = height - 60;

    // Add a title
    this.pdfService.drawText({
      page,
      text: `The "${baseWord}" Word Family`,
      font,
      size: 24,
      x: 50,
      y,
    });
    y -= 40;

    // Add the list of words
    for (const word of wordList) {
      this.pdfService.drawText({
        page,
        text: word,
        font,
        size: 18,
        x: 70,
        y,
      });
      y -= 30;
    }

    return this.pdfService.saveToBuffer(pdfDoc);
  }
}