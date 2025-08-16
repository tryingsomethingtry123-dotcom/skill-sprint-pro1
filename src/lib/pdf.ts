import jsPDF from 'jspdf';
import type { ResumeContent, ResumeStyle } from '../types/resume';

export function exportResumeToPDF(content: ResumeContent, style: ResumeStyle, filename?: string): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  
  let yPosition = margin;
  const lineHeight = 7;
  const sectionSpacing = 15;

  // Set font styles based on template
  const getFontStyles = () => {
    switch (style) {
      case 'modern':
        return {
          header: { size: 24, style: 'bold' },
          section: { size: 14, style: 'bold' },
          body: { size: 10, style: 'normal' },
          subheader: { size: 12, style: 'bold' }
        };
      case 'classic':
        return {
          header: { size: 22, style: 'bold' },
          section: { size: 13, style: 'bold' },
          body: { size: 10, style: 'normal' },
          subheader: { size: 11, style: 'bold' }
        };
      case 'minimal':
        return {
          header: { size: 20, style: 'bold' },
          section: { size: 12, style: 'bold' },
          body: { size: 9, style: 'normal' },
          subheader: { size: 10, style: 'bold' }
        };
      default:
        return {
          header: { size: 24, style: 'bold' },
          section: { size: 14, style: 'bold' },
          body: { size: 10, style: 'normal' },
          subheader: { size: 12, style: 'bold' }
        };
    }
  };

  const fonts = getFontStyles();

  // Helper function to add text with word wrapping
  const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize: number, fontStyle: string) => {
    doc.setFontSize(fontSize);
    doc.setFont('helvetica', fontStyle as any);
    
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, x, y);
    
    return lines.length * (fontSize * 0.4); // Return height used
  };

  // Helper function to check if we need a new page
  const checkNewPage = (requiredHeight: number) => {
    if (yPosition + requiredHeight > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
      return true;
    }
    return false;
  };

  // Header section
  const headerText = content.header.name;
  const headerHeight = addWrappedText(headerText, margin, yPosition, contentWidth, fonts.header.size, fonts.header.style);
  yPosition += headerHeight + 5;

  // Contact information
  const contactInfo = [
    content.header.email,
    content.header.phone,
    content.header.location
  ].filter(Boolean).join(' • ');
  
  if (contactInfo) {
    addWrappedText(contactInfo, margin, yPosition, contentWidth, fonts.body.size, fonts.body.style);
    yPosition += lineHeight + sectionSpacing;
  }

  // Summary section
  if (content.summary) {
    checkNewPage(lineHeight * 3);
    addWrappedText('PROFESSIONAL SUMMARY', margin, yPosition, contentWidth, fonts.section.size, fonts.section.style);
    yPosition += lineHeight + 5;
    
    const summaryHeight = addWrappedText(content.summary, margin, yPosition, contentWidth, fonts.body.size, fonts.body.style);
    yPosition += summaryHeight + sectionSpacing;
  }

  // Skills section
  if (content.skills.length > 0) {
    checkNewPage(lineHeight * 3);
    addWrappedText('SKILLS', margin, yPosition, contentWidth, fonts.section.size, fonts.section.style);
    yPosition += lineHeight + 5;
    
    const skillsText = content.skills.join(' • ');
    const skillsHeight = addWrappedText(skillsText, margin, yPosition, contentWidth, fonts.body.size, fonts.body.style);
    yPosition += skillsHeight + sectionSpacing;
  }

  // Experience section
  if (content.experience.length > 0) {
    checkNewPage(lineHeight * 4);
    addWrappedText('PROFESSIONAL EXPERIENCE', margin, yPosition, contentWidth, fonts.section.size, fonts.section.style);
    yPosition += lineHeight + 5;

    for (const exp of content.experience) {
      checkNewPage(lineHeight * 4);
      
      // Job title and company
      const titleCompany = `${exp.role} | ${exp.company}`;
      addWrappedText(titleCompany, margin, yPosition, contentWidth, fonts.subheader.size, fonts.subheader.style);
      yPosition += lineHeight + 2;
      
      // Dates
      const dates = `${exp.start} - ${exp.end || 'Present'}`;
      addWrappedText(dates, margin, yPosition, contentWidth, fonts.body.size, 'italic');
      yPosition += lineHeight + 5;
      
      // Bullet points
      for (const bullet of exp.bullets) {
        checkNewPage(lineHeight * 2);
        const bulletText = `• ${bullet}`;
        const bulletHeight = addWrappedText(bulletText, margin + 5, yPosition, contentWidth - 5, fonts.body.size, fonts.body.style);
        yPosition += bulletHeight + 2;
      }
      
      yPosition += 5;
    }
  }

  // Education section
  if (content.education.length > 0) {
    checkNewPage(lineHeight * 4);
    addWrappedText('EDUCATION', margin, yPosition, contentWidth, fonts.section.size, fonts.section.style);
    yPosition += lineHeight + 5;

    for (const edu of content.education) {
      checkNewPage(lineHeight * 3);
      
      // Degree and school
      const degreeSchool = `${edu.degree} | ${edu.school}`;
      addWrappedText(degreeSchool, margin, yPosition, contentWidth, fonts.subheader.size, fonts.subheader.style);
      yPosition += lineHeight + 2;
      
      // Dates
      const dates = `${edu.start} - ${edu.end || 'Present'}`;
      addWrappedText(dates, margin, yPosition, contentWidth, fonts.body.size, 'italic');
      yPosition += lineHeight + 5;
      
      // Additional details
      if (edu.details && edu.details.length > 0) {
        for (const detail of edu.details) {
          checkNewPage(lineHeight * 2);
          const detailHeight = addWrappedText(detail, margin + 5, yPosition, contentWidth - 5, fonts.body.size, fonts.body.style);
          yPosition += detailHeight + 2;
        }
      }
      
      yPosition += 5;
    }
  }

  // Additional sections
  if (content.extras && content.extras.length > 0) {
    checkNewPage(lineHeight * 3);
    addWrappedText('ADDITIONAL INFORMATION', margin, yPosition, contentWidth, fonts.section.size, fonts.section.style);
    yPosition += lineHeight + 5;
    
    for (const extra of content.extras) {
      checkNewPage(lineHeight * 2);
      const extraHeight = addWrappedText(`• ${extra}`, margin + 5, yPosition, contentWidth - 5, fonts.body.size, fonts.body.style);
      yPosition += extraHeight + 2;
    }
  }

  // Generate filename
  const defaultFilename = `Resume_${content.header.name.replace(/\s+/g, '_')}_${style}.pdf`;
  const finalFilename = filename || defaultFilename;

  // Save the PDF
  doc.save(finalFilename);
}
