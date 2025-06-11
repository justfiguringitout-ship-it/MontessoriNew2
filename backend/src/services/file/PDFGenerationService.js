import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs/promises';
import path from 'path';

export class PDFGenerationService {
  constructor() {
    this.brandingConfig = {
      websiteUrl: 'www.montessoriactivitiesathome.com',
      primaryColor: '#2563eb', // Blue-600
      secondaryColor: '#64748b', // Slate-500
      fontSizes: {
        title: 24,
        subtitle: 18,
        body: 12,
        footer: 10
      },
      margins: {
        top: 72,    // 1 inch
        bottom: 72,
        left: 72,
        right: 72
      }
    };
  }

  /**
   * Creates a new PDF document.
   * @returns {Promise<PDFDocument>} A new PDFDocument instance.
   */
  async createNewPDF() {
    const pdfDoc = await PDFDocument.create();
    return pdfDoc;
  }

  /**
   * Adds a new page to the PDF document.
   * @param {PDFDocument} pdfDoc - The PDF document to add the page to.
   * @returns {PDFPage} The newly created page.
   */
  addPage(pdfDoc) {
    const page = pdfDoc.addPage();
    return page;
  }

  /**
   * Embeds a standard font into the PDF document.
   * @param {PDFDocument} pdfDoc - The PDF document.
   * @param {string} fontName - The name of the standard font (e.g., StandardFonts.Helvetica).
   * @returns {Promise<PDFFont>} The embedded font.
   */
  async embedFont(pdfDoc, fontName = StandardFonts.Helvetica) {
    const font = await pdfDoc.embedFont(fontName);
    return font;
  }

  /**
   * Adds text to a page in the PDF document.
   * @param {object} options - The options for adding text.
   * @param {PDFPage} options.page - The page to add the text to.
   * @param {string} options.text - The text to add.
   * @param {PDFFont} options.font - The font to use.
   * @param {number} options.size - The font size.
   * @param {number} options.x - The x coordinate.
   * @param {number} options.y - The y coordinate.
   * @param {rgb} [options.color] - The color of the text.
   */
  drawText({ page, text, font, size, x, y, color = rgb(0, 0, 0) }) {
    page.drawText(text, { x, y, font, size, color });
  }

  /**
   * Saves the PDF document to a buffer.
   * @param {PDFDocument} pdfDoc - The PDF document to save.
   * @returns {Promise<Buffer>} A promise that resolves with the PDF as a Buffer.
   */
  async saveToBuffer(pdfDoc) {
    const pdfBytes = await pdfDoc.save();
    return Buffer.from(pdfBytes);
  }

  /**
   * Example of creating a simple PDF.
   * @returns {Promise<Buffer>} A promise that resolves with the generated PDF as a Buffer.
   */
  async createSamplePDF() {
    const pdfDoc = await this.createNewPDF();
    const page = this.addPage(pdfDoc);
    const font = await this.embedFont(pdfDoc);

    this.drawText({
      page,
      text: 'Hello, World!',
      font,
      size: 50,
      x: 50,
      y: page.getHeight() - 100,
    });

    return this.saveToBuffer(pdfDoc);
  }

  createDocument(options = {}) {
    return new PDFDocument({
      size: 'LETTER', // 8.5 x 11 inches
      margin: this.brandingConfig.margins.top,
      info: {
        Title: options.title || 'Montessori Activity',
        Author: 'Montessori Activities at Home',
        Subject: options.subject || 'Educational Content',
        Creator: 'montessoriactivitiesathome.com',
        ...options.info
      }
    });
  }

  addBrandingHeader(doc, title, subtitle = null) {
    const pageWidth = doc.page.width;
    const marginLeft = this.brandingConfig.margins.left;
    const marginRight = this.brandingConfig.margins.right;
    const contentWidth = pageWidth - marginLeft - marginRight;

    // Title
    doc.fontSize(this.brandingConfig.fontSizes.title)
       .fillColor(this.brandingConfig.primaryColor)
       .font('Helvetica-Bold')
       .text(title, marginLeft, doc.y, {
         width: contentWidth,
         align: 'center'
       });

    doc.moveDown(0.5);

    // Subtitle if provided
    if (subtitle) {
      doc.fontSize(this.brandingConfig.fontSizes.subtitle)
         .fillColor(this.brandingConfig.secondaryColor)
         .font('Helvetica')
         .text(subtitle, marginLeft, doc.y, {
           width: contentWidth,
           align: 'center'
         });
      
      doc.moveDown(0.5);
    }

    // Add some space after header
    doc.moveDown(1);

    return doc.y;
  }

  addBrandingFooter(doc) {
    const pageHeight = doc.page.height;
    const marginBottom = this.brandingConfig.margins.bottom;
    const marginLeft = this.brandingConfig.margins.left;
    const marginRight = this.brandingConfig.margins.right;
    const contentWidth = doc.page.width - marginLeft - marginRight;
    
    const footerY = pageHeight - marginBottom + 20;

    // Website URL
    doc.fontSize(this.brandingConfig.fontSizes.footer)
       .fillColor(this.brandingConfig.secondaryColor)
       .font('Helvetica')
       .text(this.brandingConfig.websiteUrl, marginLeft, footerY, {
         width: contentWidth,
         align: 'center'
       });
  }

  async generateActivityPDF(activities, metadata = {}) {
    return new Promise((resolve, reject) => {
      try {
        const doc = this.createDocument({
          title: 'Montessori Activities',
          subject: 'Educational Activities'
        });

        const buffers = [];
        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => {
          const pdfBuffer = Buffer.concat(buffers);
          resolve(pdfBuffer);
        });

        // Add header
        this.addBrandingHeader(doc, 'Montessori Activities', 
          metadata.childAge ? `For ${metadata.childAge} year old` : null);

        // Add household items used
        if (metadata.householdItems && metadata.householdItems.length > 0) {
          doc.fontSize(this.brandingConfig.fontSizes.body)
             .fillColor('#000000')
             .font('Helvetica-Bold')
             .text('Household Items Used:', doc.x, doc.y);
          
          doc.font('Helvetica')
             .text(metadata.householdItems.join(', '), doc.x, doc.y);
          
          doc.moveDown(1);
        }

        // Add activities
        activities.forEach((activity, index) => {
          this.addActivity(doc, activity, index + 1);
          
          // Add page break if not the last activity
          if (index < activities.length - 1) {
            doc.addPage();
            this.addBrandingHeader(doc, 'Montessori Activities', `Activity ${index + 2}`);
          }
        });

        // Add footer to all pages
        const range = doc.bufferedPageRange();
        for (let i = range.start; i < range.start + range.count; i++) {
          doc.switchToPage(i);
          this.addBrandingFooter(doc);
        }

        doc.end();
      } catch (error) {
        reject(error);
      }
    });
  }

  addActivity(doc, activity, activityNumber) {
    const marginLeft = this.brandingConfig.margins.left;
    const marginRight = this.brandingConfig.margins.right;
    const contentWidth = doc.page.width - marginLeft - marginRight;

    // Activity number and title
    doc.fontSize(this.brandingConfig.fontSizes.subtitle)
       .fillColor(this.brandingConfig.primaryColor)
       .font('Helvetica-Bold')
       .text(`Activity ${activityNumber}: ${activity.title}`, marginLeft, doc.y, {
         width: contentWidth
       });

    doc.moveDown(0.5);

    // Description
    if (activity.description) {
      doc.fontSize(this.brandingConfig.fontSizes.body)
         .fillColor('#000000')
         .font('Helvetica')
         .text(activity.description, marginLeft, doc.y, {
           width: contentWidth,
           align: 'justify'
         });
      
      doc.moveDown(0.5);
    }

    // Materials needed
    if (activity.materialsNeeded && activity.materialsNeeded.length > 0) {
      doc.font('Helvetica-Bold')
         .text('Materials Needed:', marginLeft, doc.y);
      
      activity.materialsNeeded.forEach(material => {
        doc.font('Helvetica')
           .text(`• ${material}`, marginLeft + 20, doc.y);
      });
      
      doc.moveDown(0.5);
    }

    // Instructions
    if (activity.instructions) {
      doc.font('Helvetica-Bold')
         .text('Instructions:', marginLeft, doc.y);
      
      doc.font('Helvetica')
         .text(activity.instructions, marginLeft, doc.y, {
           width: contentWidth,
           align: 'justify'
         });
      
      doc.moveDown(0.5);
    }

    // Learning objectives
    if (activity.learningObjectives && activity.learningObjectives.length > 0) {
      doc.font('Helvetica-Bold')
         .text('Learning Objectives:', marginLeft, doc.y);
      
      activity.learningObjectives.forEach(objective => {
        doc.font('Helvetica')
           .text(`• ${objective}`, marginLeft + 20, doc.y);
      });
      
      doc.moveDown(0.5);
    }

    // Duration and difficulty
    const details = [];
    if (activity.estimatedDuration) {
      details.push(`Duration: ${activity.estimatedDuration}`);
    }
    if (activity.difficultyLevel) {
      details.push(`Difficulty: ${activity.difficultyLevel}`);
    }
    
    if (details.length > 0) {
      doc.fontSize(this.brandingConfig.fontSizes.body - 1)
         .fillColor(this.brandingConfig.secondaryColor)
         .font('Helvetica-Oblique')
         .text(details.join(' | '), marginLeft, doc.y);
      
      doc.moveDown(0.5);
    }

    // Safety notes
    if (activity.safetyNotes) {
      doc.fontSize(this.brandingConfig.fontSizes.body)
         .fillColor('#dc2626') // Red-600
         .font('Helvetica-Bold')
         .text('⚠️ Safety Notes:', marginLeft, doc.y);
      
      doc.fillColor('#000000')
         .font('Helvetica')
         .text(activity.safetyNotes, marginLeft, doc.y, {
           width: contentWidth,
           align: 'justify'
         });
    }
  }

  async generateMathWorksheetPDF(worksheetData, metadata = {}) {
    return new Promise((resolve, reject) => {
      try {
        const doc = this.createDocument({
          title: `Math Worksheet - ${metadata.concept || 'Practice'}`,
          subject: 'Math Worksheet'
        });

        const buffers = [];
        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => {
          const pdfBuffer = Buffer.concat(buffers);
          resolve(pdfBuffer);
        });

        // Add header
        this.addBrandingHeader(doc, 'Math Worksheet', 
          metadata.concept ? `${metadata.concept.charAt(0).toUpperCase() + metadata.concept.slice(1)} Practice` : null);

        // Add worksheet content
        this.addMathProblems(doc, worksheetData.problems, metadata);

        // Add footer
        this.addBrandingFooter(doc);

        doc.end();
      } catch (error) {
        reject(error);
      }
    });
  }

  addMathProblems(doc, problems, metadata) {
    const marginLeft = this.brandingConfig.margins.left;
    const marginRight = this.brandingConfig.margins.right;
    const contentWidth = doc.page.width - marginLeft - marginRight;

    // Instructions
    if (metadata.instructions) {
      doc.fontSize(this.brandingConfig.fontSizes.body)
         .fillColor('#000000')
         .font('Helvetica')
         .text(metadata.instructions, marginLeft, doc.y, {
           width: contentWidth
         });
      
      doc.moveDown(1);
    }

    // Problems
    problems.forEach((problem, index) => {
      if (index > 0 && index % 5 === 0) {
        // Add some space every 5 problems
        doc.moveDown(0.5);
      }

      doc.fontSize(this.brandingConfig.fontSizes.subtitle)
         .fillColor('#000000')
         .font('Helvetica')
         .text(`${index + 1}. ${problem.question}`, marginLeft, doc.y);

      // Add visual elements if provided
      if (problem.visualElements) {
        doc.moveDown(0.3);
        doc.fontSize(this.brandingConfig.fontSizes.body)
           .text(problem.visualElements, marginLeft + 30, doc.y);
      }

      // Add answer line
      doc.moveDown(0.5);
      doc.text('Answer: ___________', marginLeft + 30, doc.y);
      
      doc.moveDown(0.8);
    });

    // Answer key if provided
    if (metadata.includeAnswerKey && problems.length > 0) {
      doc.addPage();
      this.addBrandingHeader(doc, 'Answer Key');
      
      problems.forEach((problem, index) => {
        doc.fontSize(this.brandingConfig.fontSizes.body)
           .text(`${index + 1}. ${problem.answer}`, marginLeft, doc.y);
      });
      
      this.addBrandingFooter(doc);
    }
  }

  async generateWordFamilyPDF(wordData, metadata = {}) {
    return new Promise((resolve, reject) => {
      try {
        const doc = this.createDocument({
          title: `Word Family Worksheet - ${wordData.family || 'Practice'}`,
          subject: 'Word Family Worksheet'
        });

        const buffers = [];
        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => {
          const pdfBuffer = Buffer.concat(buffers);
          resolve(pdfBuffer);
        });

        // Add header
        this.addBrandingHeader(doc, 'Word Family Worksheet', 
          wordData.family ? `"${wordData.family}" Family` : null);

        // Add word family content
        this.addWordFamilyContent(doc, wordData);

        // Add footer
        this.addBrandingFooter(doc);

        doc.end();
      } catch (error) {
        reject(error);
      }
    });
  }

  addWordFamilyContent(doc, wordData) {
    const marginLeft = this.brandingConfig.margins.left;
    const marginRight = this.brandingConfig.margins.right;
    const contentWidth = doc.page.width - marginLeft - marginRight;

    // Word family pattern
    if (wordData.family) {
      doc.fontSize(this.brandingConfig.fontSizes.subtitle)
         .fillColor(this.brandingConfig.primaryColor)
         .font('Helvetica-Bold')
         .text(`Word Family: ${wordData.family}`, marginLeft, doc.y);
      
      doc.moveDown(1);
    }

    // Words
    if (wordData.words && wordData.words.length > 0) {
      doc.fontSize(this.brandingConfig.fontSizes.body)
         .fillColor('#000000')
         .font('Helvetica-Bold')
         .text('Practice Words:', marginLeft, doc.y);
      
      doc.moveDown(0.5);

      wordData.words.forEach((word, index) => {
        doc.fontSize(this.brandingConfig.fontSizes.subtitle)
           .font('Helvetica')
           .text(`${index + 1}. ${word}`, marginLeft + 20, doc.y);
        
        // Add tracing lines
        doc.moveDown(0.3);
        doc.fontSize(this.brandingConfig.fontSizes.body)
           .fillColor('#cccccc')
           .text('_ '.repeat(word.length * 2), marginLeft + 60, doc.y);
        
        doc.moveDown(0.8);
      });
    }

    // Practice section
    doc.moveDown(1);
    doc.fontSize(this.brandingConfig.fontSizes.body)
       .fillColor('#000000')
       .font('Helvetica-Bold')
       .text('Write your own words with this pattern:', marginLeft, doc.y);
    
    doc.moveDown(0.5);
    
    // Add blank lines for practice
    for (let i = 0; i < 5; i++) {
      doc.fontSize(this.brandingConfig.fontSizes.body)
         .text(`${i + 1}. ________________________________`, marginLeft + 20, doc.y);
      doc.moveDown(0.6);
    }
  }

  async generateColoringPagePDF(imageBuffer, metadata = {}) {
    return new Promise((resolve, reject) => {
      try {
        const doc = this.createDocument({
          title: `Coloring Page - ${metadata.subject || 'Fun Activity'}`,
          subject: 'Coloring Page'
        });

        const buffers = [];
        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => {
          const pdfBuffer = Buffer.concat(buffers);
          resolve(pdfBuffer);
        });

        // For coloring pages, we typically just embed the image
        // The image should already include the title and footer from the generation prompt
        
        const marginLeft = this.brandingConfig.margins.left;
        const marginTop = this.brandingConfig.margins.top;
        const contentWidth = doc.page.width - marginLeft - this.brandingConfig.margins.right;
        const contentHeight = doc.page.height - marginTop - this.brandingConfig.margins.bottom;

        // Add the coloring page image
        doc.image(imageBuffer, marginLeft, marginTop, {
          fit: [contentWidth, contentHeight],
          align: 'center',
          valign: 'center'
        });

        doc.end();
      } catch (error) {
        reject(error);
      }
    });
  }

  // Utility method to convert buffer to base64 for testing
  bufferToBase64(buffer) {
    return buffer.toString('base64');
  }

  // Method to save PDF to file system for debugging
  async savePDFToFile(buffer, filename) {
    try {
      const outputPath = path.join(process.cwd(), 'temp', filename);
      
      // Ensure temp directory exists
      const tempDir = path.dirname(outputPath);
      if (!fs.existsSync(tempDir)) {
        fs.mkdirSync(tempDir, { recursive: true });
      }

      fs.writeFileSync(outputPath, buffer);
      console.log(`📄 PDF saved to: ${outputPath}`);
      return outputPath;
    } catch (error) {
      console.error('❌ Failed to save PDF:', error);
      throw error;
    }
  }
}