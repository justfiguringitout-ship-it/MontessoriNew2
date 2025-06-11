import { PDFGenerationService } from '../file/PDFGenerationService.js';
import { ActivityGenerationService } from './ActivityGenerationService.js'; // Reusing for LLM/Image generation access

export class ColoringPageService {
  constructor() {
    this.pdfService = new PDFGenerationService();
    this.activityService = new ActivityGenerationService();
  }

  /**
   * Generates a coloring page PDF from a user prompt.
   * @param {object} options - The options for coloring page generation.
   * @param {string} options.prompt - The user's prompt for the image (e.g., "a friendly dinosaur").
   * @returns {Promise<Buffer>} A promise that resolves with the generated PDF as a Buffer.
   */
  async generateWorksheet({ prompt }) {
    try {
      // 1. Generate an image from the prompt
      const imageUrl = await this.generateImage(prompt);

      // 2. Fetch the image data
      const imageBuffer = await this.fetchImage(imageUrl);

      // 3. Create the PDF with the image
      const pdfBuffer = await this.createWorksheetPDF(imageBuffer, prompt);
      
      return pdfBuffer;
    } catch (error) {
      console.error('Error generating coloring page:', error);
      throw new Error('Failed to generate coloring page.');
    }
  }

  /**
   * Uses an AI service to generate an image.
   * @private
   */
  async generateImage(prompt) {
    // This is a placeholder. In a real implementation, you would use an image generation API.
    // For now, we'll use a placeholder image URL.
    console.log(`Generating image for prompt: "${prompt}"`);
    // Example using a placeholder service that returns a direct image URL
    // const response = await this.activityService.llmProvider.generateImage(prompt);
    // return response.imageUrl;
    
    // Using a placeholder image for development
    return 'https://i.imgur.com/3bYp5hF.png'; // A simple cat coloring page
  }
  
  /**
   * Fetches an image from a URL and returns it as a buffer.
   * @private
   */
  async fetchImage(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }

  /**
   * Creates the PDF document for the worksheet.
   * @private
   */
  async createWorksheetPDF(imageBuffer, prompt) {
    const pdfDoc = await this.pdfService.createNewPDF();
    const page = this.pdfService.addPage(pdfDoc);
    const { width, height } = page.getSize();

    const image = await pdfDoc.embedPng(imageBuffer);
    const imageDims = image.scale(0.8); // Scale to 80% of its size

    page.drawImage(image, {
      x: (width - imageDims.width) / 2,
      y: (height - imageDims.height) / 2,
      width: imageDims.width,
      height: imageDims.height,
    });
    
    // Add a title at the bottom
    const font = await this.pdfService.embedFont(pdfDoc);
    this.pdfService.drawText({
      page,
      text: prompt,
      font,
      size: 14,
      x: 50,
      y: 50,
    });

    return this.pdfService.saveToBuffer(pdfDoc);
  }
} 