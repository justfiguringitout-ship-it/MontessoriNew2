export class ContentValidationService {
  constructor() {
    // Safety keywords that should trigger review
    this.safetyKeywords = [
      'knife', 'sharp', 'cut', 'fire', 'burn', 'hot', 'dangerous', 'poison',
      'chemical', 'medicine', 'pills', 'match', 'lighter', 'glass', 'broken',
      'electrical', 'outlet', 'wire', 'climb', 'height', 'fall', 'choke',
      'small parts', 'swallow', 'allergic', 'toxic', 'bleach', 'cleaning'
    ];

    // Inappropriate content keywords
    this.inappropriateKeywords = [
      'violence', 'weapon', 'gun', 'blood', 'death', 'kill', 'hurt', 'pain',
      'scary', 'monster', 'nightmare', 'adult', 'inappropriate', 'private'
    ];

    // Age-appropriate vocabulary levels
    this.vocabularyLevels = {
      2: { maxSyllables: 2, maxLetters: 6, complexWords: [] },
      3: { maxSyllables: 2, maxLetters: 7, complexWords: ['play', 'help', 'look'] },
      4: { maxSyllables: 3, maxLetters: 8, complexWords: ['happy', 'family', 'together'] },
      5: { maxSyllables: 3, maxLetters: 9, complexWords: ['beautiful', 'wonderful', 'important'] },
      6: { maxSyllables: 4, maxLetters: 10, complexWords: ['understand', 'different', 'remember'] },
      7: { maxSyllables: 4, maxLetters: 12, complexWords: ['discover', 'explore', 'adventure'] },
      8: { maxSyllables: 5, maxLetters: 15, complexWords: ['experiment', 'creative', 'imagination'] }
    };

    // Montessori principles to validate against
    this.montessoriPrinciples = {
      independence: ['choose', 'decide', 'try', 'practice', 'learn'],
      practical_life: ['real', 'everyday', 'useful', 'care', 'order'],
      sensory: ['touch', 'feel', 'see', 'hear', 'smell', 'texture', 'sound'],
      respectful: ['gentle', 'careful', 'respect', 'kind', 'patience'],
      child_led: ['explore', 'discover', 'interest', 'curious', 'wonder']
    };
  }

  async validateActivityGeneration(activities, metadata = {}) {
    try {
      console.log('🔍 Validating activity generation...');

      const validationResults = {
        isValid: true,
        warnings: [],
        errors: [],
        suggestions: [],
        score: 100
      };

      // Validate each activity
      for (let i = 0; i < activities.length; i++) {
        const activity = activities[i];
        const activityResults = await this.validateSingleActivity(activity, metadata, i + 1);
        
        // Merge results
        validationResults.warnings.push(...activityResults.warnings);
        validationResults.errors.push(...activityResults.errors);
        validationResults.suggestions.push(...activityResults.suggestions);
        validationResults.score = Math.min(validationResults.score, activityResults.score);
        
        if (!activityResults.isValid) {
          validationResults.isValid = false;
        }
      }

      // Overall validation
      if (validationResults.errors.length > 0) {
        validationResults.isValid = false;
      }

      // Generate final score
      validationResults.score = this.calculateFinalScore(validationResults);

      console.log(`✅ Validation complete. Score: ${validationResults.score}/100`);
      return validationResults;

    } catch (error) {
      console.error('❌ Validation failed:', error);
      return {
        isValid: false,
        warnings: [],
        errors: [`Validation system error: ${error.message}`],
        suggestions: [],
        score: 0
      };
    }
  }

  async validateSingleActivity(activity, metadata, activityNumber) {
    const results = {
      isValid: true,
      warnings: [],
      errors: [],
      suggestions: [],
      score: 100
    };

    // Safety validation
    const safetyResults = this.validateSafety(activity);
    this.mergeResults(results, safetyResults);

    // Age appropriateness
    const ageResults = this.validateAgeAppropriateness(activity, metadata.childAge);
    this.mergeResults(results, ageResults);

    // Content appropriateness
    const contentResults = this.validateContentAppropriateness(activity);
    this.mergeResults(results, contentResults);

    // Montessori alignment
    const montessoriResults = this.validateMontessoriAlignment(activity);
    this.mergeResults(results, montessoriResults);

    // Household item validation
    const householdResults = this.validateHouseholdItems(activity, metadata.householdItems);
    this.mergeResults(results, householdResults);

    // Instruction clarity
    const clarityResults = this.validateInstructionClarity(activity);
    this.mergeResults(results, clarityResults);

    // Add activity context to messages
    results.warnings = results.warnings.map(w => `Activity ${activityNumber}: ${w}`);
    results.errors = results.errors.map(e => `Activity ${activityNumber}: ${e}`);
    results.suggestions = results.suggestions.map(s => `Activity ${activityNumber}: ${s}`);

    return results;
  }

  validateSafety(activity) {
    const results = { isValid: true, warnings: [], errors: [], suggestions: [], score: 100 };
    
    const activityText = this.getActivityText(activity).toLowerCase();
    
    // Check for safety keywords
    const foundSafetyKeywords = this.safetyKeywords.filter(keyword => 
      activityText.includes(keyword.toLowerCase())
    );

    if (foundSafetyKeywords.length > 0) {
      if (foundSafetyKeywords.some(k => ['knife', 'fire', 'poison', 'electrical'].includes(k))) {
        results.errors.push(`Contains high-risk safety concerns: ${foundSafetyKeywords.join(', ')}`);
        results.isValid = false;
        results.score -= 50;
      } else {
        results.warnings.push(`Contains safety keywords: ${foundSafetyKeywords.join(', ')}`);
        results.score -= 10;
        
        // Check if safety notes are present
        if (!activity.safetyNotes || activity.safetyNotes.trim().length === 0) {
          results.suggestions.push('Consider adding safety notes for activities involving these materials');
        }
      }
    }

    // Check for inappropriate content
    const foundInappropriate = this.inappropriateKeywords.filter(keyword => 
      activityText.includes(keyword.toLowerCase())
    );

    if (foundInappropriate.length > 0) {
      results.errors.push(`Contains inappropriate content: ${foundInappropriate.join(', ')}`);
      results.isValid = false;
      results.score -= 30;
    }

    return results;
  }

  validateAgeAppropriateness(activity, targetAge) {
    const results = { isValid: true, warnings: [], errors: [], suggestions: [], score: 100 };
    
    if (!targetAge || targetAge < 2 || targetAge > 8) {
      results.warnings.push('Target age not specified or outside typical range (2-8 years)');
      return results;
    }

    const vocabularyLevel = this.vocabularyLevels[targetAge];
    if (!vocabularyLevel) {
      results.warnings.push(`No vocabulary guidelines available for age ${targetAge}`);
      return results;
    }

    const activityText = this.getActivityText(activity);
    const words = activityText.toLowerCase().match(/\b\w+\b/g) || [];
    
    let complexWordCount = 0;
    let longWordCount = 0;

    words.forEach(word => {
      if (word.length > vocabularyLevel.maxLetters) {
        longWordCount++;
      }
      
      // Simple syllable count estimation
      const syllables = this.estimateSyllables(word);
      if (syllables > vocabularyLevel.maxSyllables) {
        complexWordCount++;
      }
    });

    const complexWordRatio = complexWordCount / words.length;
    const longWordRatio = longWordCount / words.length;

    if (complexWordRatio > 0.1) { // More than 10% complex words
      results.warnings.push(`High complexity for age ${targetAge}: ${Math.round(complexWordRatio * 100)}% of words may be too advanced`);
      results.score -= 15;
    }

    if (longWordRatio > 0.05) { // More than 5% long words
      results.suggestions.push('Consider using shorter, simpler words for better age appropriateness');
      results.score -= 10;
    }

    // Check instruction length
    if (activity.instructions && activity.instructions.split('.').length > (targetAge + 2)) {
      results.suggestions.push('Instructions may be too long for the target age group');
      results.score -= 5;
    }

    return results;
  }

  validateContentAppropriateness(activity) {
    const results = { isValid: true, warnings: [], errors: [], suggestions: [], score: 100 };
    
    const activityText = this.getActivityText(activity);
    
    // Check for educational value
    const educationalKeywords = [
      'learn', 'practice', 'develop', 'skill', 'understand', 'explore',
      'discover', 'create', 'build', 'make', 'count', 'sort', 'match'
    ];
    
    const hasEducationalContent = educationalKeywords.some(keyword => 
      activityText.toLowerCase().includes(keyword)
    );

    if (!hasEducationalContent) {
      results.warnings.push('Limited educational keywords found - consider emphasizing learning objectives');
      results.score -= 10;
    }

    // Check for clear learning objectives
    if (!activity.learningObjectives || activity.learningObjectives.length === 0) {
      results.suggestions.push('Learning objectives not specified - helps parents understand educational value');
      results.score -= 5;
    }

    // Check for material list
    if (!activity.materialsNeeded || activity.materialsNeeded.length === 0) {
      results.warnings.push('No materials list provided');
      results.score -= 10;
    }

    return results;
  }

  validateMontessoriAlignment(activity) {
    const results = { isValid: true, warnings: [], errors: [], suggestions: [], score: 100 };
    
    const activityText = this.getActivityText(activity).toLowerCase();
    
    let montessoriScore = 0;
    const foundPrinciples = [];

    // Check alignment with Montessori principles
    Object.entries(this.montessoriPrinciples).forEach(([principle, keywords]) => {
      const hasKeywords = keywords.some(keyword => activityText.includes(keyword));
      if (hasKeywords) {
        montessoriScore += 20;
        foundPrinciples.push(principle);
      }
    });

    if (montessoriScore === 0) {
      results.warnings.push('Limited alignment with Montessori principles detected');
      results.suggestions.push('Consider emphasizing independence, practical life skills, or sensory exploration');
      results.score -= 20;
    } else if (montessoriScore < 40) {
      results.suggestions.push(`Good Montessori alignment (${foundPrinciples.join(', ')}). Consider incorporating additional principles.`);
      results.score -= 5;
    }

    // Check for child-led language
    const childLedKeywords = ['choose', 'decide', 'explore', 'discover', 'try'];
    const hasChildLedLanguage = childLedKeywords.some(keyword => activityText.includes(keyword));
    
    if (!hasChildLedLanguage) {
      results.suggestions.push('Consider using more child-led language (e.g., "let them choose", "encourage exploration")');
      results.score -= 5;
    }

    return results;
  }

  validateHouseholdItems(activity, requestedItems) {
    const results = { isValid: true, warnings: [], errors: [], suggestions: [], score: 100 };
    
    if (!requestedItems || requestedItems.length === 0) {
      return results;
    }

    const activityText = this.getActivityText(activity).toLowerCase();
    const mentionedItems = [];
    const missingItems = [];

    requestedItems.forEach(item => {
      if (activityText.includes(item.toLowerCase())) {
        mentionedItems.push(item);
      } else {
        missingItems.push(item);
      }
    });

    if (missingItems.length > 0) {
      results.warnings.push(`Requested household items not mentioned in activity: ${missingItems.join(', ')}`);
      results.score -= 10;
    }

    if (mentionedItems.length === 0 && requestedItems.length > 0) {
      results.errors.push('Activity does not incorporate any of the requested household items');
      results.isValid = false;
      results.score -= 30;
    }

    return results;
  }

  validateInstructionClarity(activity) {
    const results = { isValid: true, warnings: [], errors: [], suggestions: [], score: 100 };
    
    if (!activity.instructions || activity.instructions.trim().length === 0) {
      results.errors.push('No instructions provided');
      results.isValid = false;
      results.score -= 40;
      return results;
    }

    const instructions = activity.instructions;
    
    // Check instruction length
    if (instructions.length < 50) {
      results.warnings.push('Instructions seem very brief - consider adding more detail');
      results.score -= 10;
    }

    // Check for step-by-step format
    const hasNumberedSteps = /\d+\.|\d+\)/.test(instructions);
    const hasBulletPoints = /•|‣|\*/.test(instructions);
    
    if (!hasNumberedSteps && !hasBulletPoints && instructions.split('.').length > 3) {
      results.suggestions.push('Consider formatting instructions as numbered steps for clarity');
      results.score -= 5;
    }

    // Check for action verbs
    const actionVerbs = ['place', 'put', 'take', 'show', 'help', 'encourage', 'ask', 'let', 'allow'];
    const hasActionVerbs = actionVerbs.some(verb => instructions.toLowerCase().includes(verb));
    
    if (!hasActionVerbs) {
      results.suggestions.push('Instructions could benefit from more action-oriented language');
      results.score -= 5;
    }

    return results;
  }

  // Helper methods
  getActivityText(activity) {
    return [
      activity.title || '',
      activity.description || '',
      activity.instructions || '',
      (activity.materialsNeeded || []).join(' '),
      (activity.learningObjectives || []).join(' '),
      activity.safetyNotes || ''
    ].join(' ');
  }

  estimateSyllables(word) {
    // Simple syllable estimation
    word = word.toLowerCase();
    if (word.length <= 3) return 1;
    
    const vowels = 'aeiouy';
    let syllables = 0;
    let previousWasVowel = false;
    
    for (let i = 0; i < word.length; i++) {
      const isVowel = vowels.includes(word[i]);
      if (isVowel && !previousWasVowel) {
        syllables++;
      }
      previousWasVowel = isVowel;
    }
    
    // Adjust for silent 'e'
    if (word.endsWith('e')) {
      syllables--;
    }
    
    return Math.max(1, syllables);
  }

  mergeResults(target, source) {
    target.warnings.push(...source.warnings);
    target.errors.push(...source.errors);
    target.suggestions.push(...source.suggestions);
    target.score = Math.min(target.score, source.score);
    
    if (!source.isValid) {
      target.isValid = false;
    }
  }

  calculateFinalScore(results) {
    let score = results.score;
    
    // Penalty for errors
    score -= results.errors.length * 15;
    
    // Minor penalty for warnings
    score -= results.warnings.length * 5;
    
    // Very minor penalty for suggestions
    score -= results.suggestions.length * 2;
    
    return Math.max(0, Math.min(100, score));
  }

  // Content-specific validation methods
  async validateMathWorksheet(worksheetData, metadata = {}) {
    const results = { isValid: true, warnings: [], errors: [], suggestions: [], score: 100 };
    
    if (!worksheetData.problems || worksheetData.problems.length === 0) {
      results.errors.push('No math problems provided');
      results.isValid = false;
      results.score -= 50;
      return results;
    }

    // Validate each problem
    worksheetData.problems.forEach((problem, index) => {
      if (!problem.question || problem.question.trim().length === 0) {
        results.errors.push(`Problem ${index + 1}: No question provided`);
        results.isValid = false;
        results.score -= 10;
      }

      if (problem.answer === undefined || problem.answer === null) {
        results.errors.push(`Problem ${index + 1}: No answer provided`);
        results.isValid = false;
        results.score -= 10;
      }

      // Age-appropriate number ranges
      if (metadata.targetAge && metadata.targetAge <= 5) {
        const numbers = problem.question.match(/\d+/g) || [];
        const hasLargeNumbers = numbers.some(num => parseInt(num) > 10);
        
        if (hasLargeNumbers) {
          results.warnings.push(`Problem ${index + 1}: Numbers may be too large for age ${metadata.targetAge}`);
          results.score -= 5;
        }
      }
    });

    return results;
  }

  async validateWordFamily(wordData, metadata = {}) {
    const results = { isValid: true, warnings: [], errors: [], suggestions: [], score: 100 };
    
    if (!wordData.words || wordData.words.length === 0) {
      results.errors.push('No words provided');
      results.isValid = false;
      results.score -= 50;
      return results;
    }

    // Check if words actually rhyme
    const words = wordData.words;
    if (words.length < 2) {
      results.warnings.push('Need at least 2 words to form a word family');
      results.score -= 10;
      return results;
    }

    // Simple rhyming check - words should have similar endings
    const endings = words.map(word => word.slice(-2).toLowerCase());
    const uniqueEndings = [...new Set(endings)];
    
    if (uniqueEndings.length > 1) {
      results.warnings.push('Words may not belong to the same word family (different endings detected)');
      results.score -= 15;
    }

    // Age appropriateness
    if (metadata.targetAge) {
      const vocabularyLevel = this.vocabularyLevels[metadata.targetAge];
      if (vocabularyLevel) {
        const tooComplexWords = words.filter(word => 
          word.length > vocabularyLevel.maxLetters
        );
        
        if (tooComplexWords.length > 0) {
          results.warnings.push(`Words may be too complex for age ${metadata.targetAge}: ${tooComplexWords.join(', ')}`);
          results.score -= 10;
        }
      }
    }

    return results;
  }

  async validateColoringPage(metadata = {}) {
    const results = { isValid: true, warnings: [], errors: [], suggestions: [], score: 100 };
    
    if (!metadata.subject || metadata.subject.trim().length === 0) {
      results.errors.push('No subject specified for coloring page');
      results.isValid = false;
      results.score -= 30;
      return results;
    }

    // Check for appropriate subjects
    const inappropriateSubjects = ['weapon', 'violence', 'scary', 'adult'];
    const hasInappropriate = inappropriateSubjects.some(subject => 
      metadata.subject.toLowerCase().includes(subject)
    );

    if (hasInappropriate) {
      results.errors.push(`Inappropriate subject for children's coloring page: ${metadata.subject}`);
      results.isValid = false;
      results.score -= 40;
    }

    return results;
  }
}