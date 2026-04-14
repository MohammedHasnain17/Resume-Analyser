const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No PDF file uploaded.' });
    }

    const filePath = req.file.path;

    // Read and parse PDF
    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(dataBuffer);

    // Clean up extracted text
    let resumeText = pdfData.text
      .replace(/\n{3,}/g, '\n\n')  // Reduce excessive newlines
      .replace(/\s{2,}/g, ' ')      // Reduce excessive spaces
      .trim();

    if (!resumeText || resumeText.length < 100) {
      // Clean up uploaded file
      fs.unlinkSync(filePath);
      return res.status(400).json({
        error: 'Could not extract text from PDF. Please ensure the PDF contains selectable text (not a scanned image).'
      });
    }

    // Delete the file after parsing (we store the text, not the file)
    fs.unlinkSync(filePath);

    res.json({
      message: 'Resume uploaded and parsed successfully',
      resumeText,
      fileName: req.file.originalname,
      pageCount: pdfData.numpages,
      wordCount: resumeText.split(/\s+/).length
    });

  } catch (error) {
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    console.error('Resume upload error:', error);

    if (error.message.includes('Invalid PDF')) {
      return res.status(400).json({ error: 'Invalid PDF file. Please upload a valid PDF.' });
    }

    res.status(500).json({ error: 'Failed to process PDF. Please try again.' });
  }
};

module.exports = { uploadResume };
