import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class ErrorHandlerService {
  constructor() {
    this.maxRetries = 3;
    this.baseDelayMs = 1000; // 1 second
    this.maxDelayMs = 30000; // 30 seconds
    
    // Error classifications
    this.retryableErrors = [
      'ECONNRESET',
      'ENOTFOUND',
      'ECONNREFUSED',
      'ETIMEDOUT',
      'RATE_LIMITED',
      'TEMPORARY_UNAVAILABLE',
      'INTERNAL_SERVER_ERROR'
    ];

    this.permanentErrors = [
      'INVALID_API_KEY',
      'INSUFFICIENT_QUOTA',
      'INVALID_REQUEST',
      'CONTENT_POLICY_VIOLATION',
      'UNAUTHORIZED'
    ];
  }

  async executeWithRetry(operation, context = {}) {
    const {
      generationId,
      userId,
      operationType = 'generation',
      maxRetries = this.maxRetries
    } = context;

    let lastError;
    let attempt = 0;

    // Log operation start
    await this.logGenerationAttempt(generationId, {
      attempt: 0,
      status: 'started',
      operationType,
      userId
    });

    while (attempt < maxRetries) {
      try {
        attempt++;
        console.log(`🔄 Attempt ${attempt}/${maxRetries} for ${operationType}`);

        const result = await operation();
        
        // Success - log and return
        await this.logGenerationAttempt(generationId, {
          attempt,
          status: 'completed',
          operationType,
          userId
        });

        console.log(`✅ ${operationType} completed successfully on attempt ${attempt}`);
        return result;

      } catch (error) {
        lastError = error;
        console.error(`❌ Attempt ${attempt} failed:`, error.message);

        // Log the error
        await this.logGenerationError(generationId, {
          attempt,
          error,
          operationType,
          userId
        });

        // Check if error is retryable
        const errorInfo = this.classifyError(error);
        
        if (!errorInfo.isRetryable || attempt >= maxRetries) {
          console.error(`💥 ${operationType} failed permanently after ${attempt} attempts`);
          
          // Log final failure
          await this.logGenerationAttempt(generationId, {
            attempt,
            status: 'failed',
            operationType,
            userId,
            finalError: error.message
          });

          throw this.createFinalError(error, attempt, errorInfo);
        }

        // Calculate delay for next attempt
        const delay = this.calculateDelay(attempt, errorInfo);
        console.log(`⏳ Waiting ${delay}ms before retry...`);
        
        await this.sleep(delay);
      }
    }

    // This should never be reached, but just in case
    throw this.createFinalError(lastError, attempt, this.classifyError(lastError));
  }

  classifyError(error) {
    const errorMessage = error.message?.toLowerCase() || '';
    const errorCode = error.code || error.status || '';

    // Check for permanent errors first
    for (const permanentError of this.permanentErrors) {
      if (errorMessage.includes(permanentError.toLowerCase()) || 
          errorCode.toString().includes(permanentError)) {
        return {
          isRetryable: false,
          category: 'permanent',
          type: permanentError,
          suggestedAction: this.getSuggestedAction(permanentError)
        };
      }
    }

    // Check for retryable errors
    for (const retryableError of this.retryableErrors) {
      if (errorMessage.includes(retryableError.toLowerCase()) || 
          errorCode.toString().includes(retryableError)) {
        return {
          isRetryable: true,
          category: 'temporary',
          type: retryableError,
          suggestedAction: 'Automatic retry will be attempted'
        };
      }
    }

    // Check HTTP status codes
    if (error.response?.status) {
      const status = error.response.status;
      
      // 4xx errors (except 429) are usually permanent
      if (status >= 400 && status < 500 && status !== 429) {
        return {
          isRetryable: false,
          category: 'client_error',
          type: `HTTP_${status}`,
          suggestedAction: 'Check request parameters and API key'
        };
      }
      
      // 5xx errors and 429 are retryable
      if (status >= 500 || status === 429) {
        return {
          isRetryable: true,
          category: 'server_error',
          type: `HTTP_${status}`,
          suggestedAction: 'Temporary server issue - automatic retry'
        };
      }
    }

    // OpenAI specific errors
    if (error.type) {
      switch (error.type) {
        case 'insufficient_quota':
          return {
            isRetryable: false,
            category: 'quota',
            type: 'INSUFFICIENT_QUOTA',
            suggestedAction: 'Check OpenAI billing and usage limits'
          };
          
        case 'invalid_request_error':
          return {
            isRetryable: false,
            category: 'request',
            type: 'INVALID_REQUEST',
            suggestedAction: 'Check request format and parameters'
          };
          
        case 'rate_limit_exceeded':
          return {
            isRetryable: true,
            category: 'rate_limit',
            type: 'RATE_LIMITED',
            suggestedAction: 'Rate limit exceeded - automatic retry with backoff'
          };
          
        case 'api_connection_error':
          return {
            isRetryable: true,
            category: 'connection',
            type: 'CONNECTION_ERROR',
            suggestedAction: 'Network issue - automatic retry'
          };
      }
    }

    // Gemini specific errors
    if (errorMessage.includes('quota') || errorMessage.includes('limit')) {
      return {
        isRetryable: errorMessage.includes('rate'),
        category: 'quota',
        type: errorMessage.includes('rate') ? 'RATE_LIMITED' : 'QUOTA_EXCEEDED',
        suggestedAction: errorMessage.includes('rate') ? 
          'Rate limit - automatic retry' : 'Check API quota'
      };
    }

    // Default to retryable for unknown errors (conservative approach)
    return {
      isRetryable: true,
      category: 'unknown',
      type: 'UNKNOWN_ERROR',
      suggestedAction: 'Unknown error - will attempt retry'
    };
  }

  calculateDelay(attempt, errorInfo) {
    let delay = this.baseDelayMs * Math.pow(2, attempt - 1); // Exponential backoff

    // Add jitter to prevent thundering herd
    const jitter = Math.random() * 0.1 * delay;
    delay += jitter;

    // Special handling for rate limits
    if (errorInfo.type === 'RATE_LIMITED') {
      delay = Math.max(delay, 5000); // At least 5 seconds for rate limits
    }

    // Cap the maximum delay
    return Math.min(delay, this.maxDelayMs);
  }

  getSuggestedAction(errorType) {
    const actions = {
      'INVALID_API_KEY': 'Verify API keys are correct and have proper permissions',
      'INSUFFICIENT_QUOTA': 'Check API billing and increase quota if needed',
      'INVALID_REQUEST': 'Review request parameters and format',
      'CONTENT_POLICY_VIOLATION': 'Modify content to comply with platform policies',
      'UNAUTHORIZED': 'Check authentication credentials',
      'RATE_LIMITED': 'Reduce request frequency or upgrade API plan',
      'TEMPORARY_UNAVAILABLE': 'Service temporarily unavailable - try again later',
      'INTERNAL_SERVER_ERROR': 'Server error - contact support if persistent'
    };

    return actions[errorType] || 'Contact support for assistance';
  }

  createFinalError(originalError, attempts, errorInfo) {
    const error = new Error(
      `Generation failed after ${attempts} attempts: ${originalError.message}`
    );
    
    error.originalError = originalError;
    error.attempts = attempts;
    error.errorInfo = errorInfo;
    error.isRetryable = errorInfo.isRetryable;
    error.suggestedAction = errorInfo.suggestedAction;
    
    return error;
  }

  async logGenerationAttempt(generationId, details) {
    if (!generationId || generationId.startsWith('demo-')) return;

    try {
      await prisma.generationError.create({
        data: {
          generationId,
          errorType: details.status === 'completed' ? 'SUCCESS' : 
                     details.status === 'failed' ? 'FINAL_FAILURE' : 'ATTEMPT',
          errorMessage: details.finalError || `${details.status} - attempt ${details.attempt}`,
          retryAttempt: details.attempt,
          stackTrace: details.finalError ? JSON.stringify(details) : null
        }
      });
    } catch (error) {
      console.error('Failed to log generation attempt:', error);
    }
  }

  async logGenerationError(generationId, details) {
    if (!generationId || generationId.startsWith('demo-')) return;

    try {
      const errorInfo = this.classifyError(details.error);
      
      await prisma.generationError.create({
        data: {
          generationId,
          errorType: errorInfo.type,
          errorMessage: details.error.message,
          retryAttempt: details.attempt,
          stackTrace: details.error.stack,
          llmProvider: details.llmProvider || null
        }
      });
    } catch (error) {
      console.error('Failed to log generation error:', error);
    }
  }

  async getGenerationErrors(generationId) {
    try {
      return await prisma.generationError.findMany({
        where: { generationId },
        orderBy: { createdAt: 'asc' }
      });
    } catch (error) {
      console.error('Failed to get generation errors:', error);
      return [];
    }
  }

  async getErrorStatistics(timeRange = '24h') {
    try {
      const since = new Date();
      
      switch (timeRange) {
        case '1h':
          since.setHours(since.getHours() - 1);
          break;
        case '24h':
          since.setDate(since.getDate() - 1);
          break;
        case '7d':
          since.setDate(since.getDate() - 7);
          break;
        case '30d':
          since.setDate(since.getDate() - 30);
          break;
      }

      const [errorStats, providerStats] = await Promise.all([
        // Error type statistics
        prisma.generationError.groupBy({
          by: ['errorType'],
          where: {
            createdAt: { gte: since }
          },
          _count: {
            errorType: true
          }
        }),
        
        // Provider statistics
        prisma.generationError.groupBy({
          by: ['llmProvider'],
          where: {
            createdAt: { gte: since },
            llmProvider: { not: null }
          },
          _count: {
            llmProvider: true
          }
        })
      ]);

      return {
        timeRange,
        since: since.toISOString(),
        errorsByType: errorStats.map(stat => ({
          type: stat.errorType,
          count: stat._count.errorType
        })),
        errorsByProvider: providerStats.map(stat => ({
          provider: stat.llmProvider,
          count: stat._count.llmProvider
        }))
      };

    } catch (error) {
      console.error('Failed to get error statistics:', error);
      return {
        timeRange,
        errorsByType: [],
        errorsByProvider: []
      };
    }
  }

  // Fallback strategies
  async executeWithFallback(primaryOperation, fallbackOperation, context = {}) {
    try {
      return await this.executeWithRetry(primaryOperation, {
        ...context,
        operationType: `${context.operationType}_primary`
      });
    } catch (primaryError) {
      console.log('🔄 Primary operation failed, trying fallback...');
      
      try {
        const result = await this.executeWithRetry(fallbackOperation, {
          ...context,
          operationType: `${context.operationType}_fallback`,
          maxRetries: 2 // Fewer retries for fallback
        });
        
        // Log successful fallback
        await this.logGenerationAttempt(context.generationId, {
          attempt: 1,
          status: 'completed_fallback',
          operationType: context.operationType,
          userId: context.userId,
          primaryError: primaryError.message
        });
        
        return result;
      } catch (fallbackError) {
        // Both failed - throw combined error
        const combinedError = new Error(
          `Both primary and fallback operations failed. ` +
          `Primary: ${primaryError.message}. ` +
          `Fallback: ${fallbackError.message}`
        );
        
        combinedError.primaryError = primaryError;
        combinedError.fallbackError = fallbackError;
        
        throw combinedError;
      }
    }
  }

  // Utility methods
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Circuit breaker pattern for repeated failures
  async checkCircuitBreaker(operationType, provider) {
    const recentErrors = await prisma.generationError.count({
      where: {
        errorType: { not: 'SUCCESS' },
        llmProvider: provider,
        createdAt: {
          gte: new Date(Date.now() - 5 * 60 * 1000) // Last 5 minutes
        }
      }
    });

    // If more than 10 errors in 5 minutes, suggest circuit breaker
    if (recentErrors > 10) {
      console.warn(`⚠️ Circuit breaker threshold reached for ${provider}: ${recentErrors} recent errors`);
      return {
        shouldBreak: true,
        errorCount: recentErrors,
        suggestion: 'Consider temporary fallback to alternative provider'
      };
    }

    return {
      shouldBreak: false,
      errorCount: recentErrors
    };
  }

  // Admin methods for error management
  async getRecentFailures(limit = 50) {
    try {
      return await prisma.generationError.findMany({
        where: {
          errorType: { not: 'SUCCESS' }
        },
        include: {
          generation: {
            select: {
              id: true,
              userId: true,
              contentType: true,
              createdAt: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        take: limit
      });
    } catch (error) {
      console.error('Failed to get recent failures:', error);
      return [];
    }
  }

  async clearOldErrors(retentionDays = 30) {
    try {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - retentionDays);

      const deleted = await prisma.generationError.deleteMany({
        where: {
          createdAt: { lt: cutoffDate }
        }
      });

      console.log(`🧹 Cleaned up ${deleted.count} old error records`);
      return deleted.count;
    } catch (error) {
      console.error('Failed to cleanup old errors:', error);
      return 0;
    }
  }
}