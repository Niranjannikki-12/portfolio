import { jsPDF } from 'jspdf';
import { PORTFOLIO_DATA } from '../types';

export function generateResumePDF(portfolioData: typeof PORTFOLIO_DATA) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 18;
  const contentWidth = pageWidth - (margin * 2); // 174mm

  let y = 18;

  // Helper: Section Headers (Indigo Accent Bar + Section Name + Styled Underline)
  const drawSectionHeader = (title: string) => {
    if (y > pageHeight - 35) {
      doc.addPage();
      y = 18;
    }

    y += 5;
    
    // Modern Indigo accent block marker
    doc.setFillColor(79, 70, 229); // Indigo #4F46E5
    doc.rect(margin, y, 4, 6, 'F');

    // Section text
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(17, 24, 39); // Slate-900
    doc.text(title.toUpperCase(), margin + 6, y + 4.8);

    // Dynamic horizontal line across remaining space
    const textWidth = doc.getTextWidth(title.toUpperCase());
    const startLineX = margin + 6 + textWidth + 5;
    doc.setDrawColor(226, 232, 240); // Slate-200
    doc.setLineWidth(0.4);
    doc.line(startLineX, y + 3, margin + contentWidth, y + 3);

    y += 10;
  };

  // Helper: Safe line height drawer with page-break awareness
  const drawLine = (text: string, xPos: number, fontSize: number, isBold: boolean, textColor: [number, number, number], spacing: number) => {
    if (y > pageHeight - 15) {
      doc.addPage();
      y = 18;
    }
    doc.setFont('Helvetica', isBold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(textColor[0], textColor[1], textColor[2]);
    doc.text(text, xPos, y);
    y += spacing;
  };

  // Helper: Pagination numbering
  const addPageNumbers = () => {
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184); // Slate 400
      
      // Footer decorative line
      doc.setDrawColor(241, 245, 249); // Slate-100
      doc.setLineWidth(0.2);
      doc.line(margin, pageHeight - 12, margin + contentWidth, pageHeight - 12);
      
      // Footer labels
      doc.text(`Dhadi Niranjan AI Portfolio Portal | Recruiter Copy`, margin, pageHeight - 8);
      
      const pageText = `Page ${i} of ${totalPages}`;
      doc.text(pageText, margin + contentWidth - doc.getTextWidth(pageText), pageHeight - 8);
    }
  };

  // ==================== 1. MAIN HEADER BANNER ====================
  // Draw top slate background block for subtle look
  doc.setFillColor(248, 250, 252); // Slate-50 background envelope
  doc.rect(margin - 2, y - 2, contentWidth + 4, 30, 'F');
  
  // Left border colored line for executive flair
  doc.setDrawColor(6, 182, 212); // Clean Cyan #06B6D4
  doc.setLineWidth(1.2);
  doc.line(margin - 2, y - 2, margin - 2, y + 28);

  // Name
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(15, 23, 42); // Deep premium slate-900
  doc.text(portfolioData.profile.name, margin + 4, y + 6);
  y += 11;

  // Title
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(79, 70, 229); // Indigo #4F46E5
  doc.text(portfolioData.profile.title, margin + 4, y);
  y += 5.5;

  // Contact Info Row
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105); // Slate-600
  
  const emailText = `Email: ${portfolioData.profile.email}`;
  const githubDisplay = portfolioData.profile.github.replace(/^https?:\/\//i, '');
  const githubText = `GitHub: ${githubDisplay}`;
  const linkedinDisplay = portfolioData.profile.linkedin.replace(/^https?:\/\//i, '');
  const linkedinText = `LinkedIn: ${linkedinDisplay}`;

  doc.text(`${emailText}   |   ${linkedinText}   |   ${githubText}`, margin + 4, y);
  y += 14; // Shift past the header background box

  // ==================== 2. PROFILE OBJECTIVE ====================
  drawSectionHeader('Career Objective');
  
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85); // Slate 700
  
  const objectiveLines = doc.splitTextToSize(portfolioData.profile.objective, contentWidth);
  for (const line of objectiveLines) {
    if (y > pageHeight - 15) {
      doc.addPage();
      y = 18;
    }
    doc.text(line, margin, y);
    y += 4.2;
  }
  y += 2;

  // ==================== 3. EDUCATION ====================
  drawSectionHeader('Education');

  portfolioData.education.forEach((edu) => {
    // School Title + Date (Right Aligned)
    if (y > pageHeight - 25) {
      doc.addPage();
      y = 18;
    }

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(17, 24, 39); // Deep dark
    doc.text(edu.degree, margin, y);

    const periodText = edu.period;
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(79, 70, 229); // Indigo
    doc.text(periodText, margin + contentWidth - doc.getTextWidth(periodText), y);
    y += 4.5;

    // School Name & Grade
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    
    const gradeString = edu.gpa ? ` | Grade: ${edu.gpa}` : '';
    doc.text(`${edu.institution}${gradeString}`, margin, y);
    y += 5;

    // Description text wrapping
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139); // Slate-500
    
    const eduLines = doc.splitTextToSize(edu.description, contentWidth);
    for (const line of eduLines) {
      if (y > pageHeight - 15) {
        doc.addPage();
        y = 18;
      }
      doc.text(line, margin, y);
      y += 3.8;
    }
    y += 4; // gap
  });

  // ==================== 4. KEY TECHNICAL SKILLS ====================
  drawSectionHeader('Technical Skills');

  // Group skills by category beautifully
  const categoryHeaders: Record<string, string> = {
    programming: 'Languages',
    webDev: 'Web Engineering',
    database: 'Databases',
    tools: 'Developer Utilities & Platforms'
  };

  const groupedSkills: Record<string, string[]> = {
    programming: [],
    webDev: [],
    database: [],
    tools: []
  };

  portfolioData.skills.forEach((skill) => {
    const cat = skill.category || 'tools';
    groupedSkills[cat] = groupedSkills[cat] || [];
    groupedSkills[cat].push(`${skill.name} (${skill.level}%)`);
  });

  Object.entries(groupedSkills).forEach(([cat, list]) => {
    if (list.length === 0) return;
    
    if (y > pageHeight - 20) {
      doc.addPage();
      y = 18;
    }

    const categoryTitle = categoryHeaders[cat] || cat.toUpperCase();
    
    // Category title
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59); // Slate 800
    doc.text(`${categoryTitle}:`, margin, y);

    // List of skills
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    
    const skillsString = list.join(', ');
    const labelWidth = doc.getTextWidth(`${categoryTitle}: `);
    const textLines = doc.splitTextToSize(skillsString, contentWidth - labelWidth - 2);

    textLines.forEach((line: string, index: number) => {
      if (y > pageHeight - 15) {
        doc.addPage();
        y = 18;
      }
      // First line aligns to label, subsequent lines indent to label width
      const xOffset = index === 0 ? margin + labelWidth + 2 : margin + labelWidth + 2;
      doc.text(line, xOffset, y);
      y += 4;
    });
    
    y += 1; // Subtle spacing between skill groupings
  });
  y += 3;

  // ==================== 5. ENGINEERING PROJECTS ====================
  drawSectionHeader('Selected Engineering Projects');

  portfolioData.projects.forEach((proj, idx) => {
    if (y > pageHeight - 30) {
      doc.addPage();
      y = 18;
    }

    // Project Name
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(17, 24, 39);
    doc.text(`${idx + 1}. ${proj.title}`, margin, y);

    // Tech Tags side margin
    const techText = `[ ${proj.tags.join(', ')} ]`;
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(6, 182, 212); // Cyan
    const techWidth = doc.getTextWidth(techText);
    doc.text(techText, margin + contentWidth - techWidth, y);
    y += 4.5;

    // Short description
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    
    const projLines = doc.splitTextToSize(proj.description, contentWidth);
    for (const line of projLines) {
      if (y > pageHeight - 15) {
        doc.addPage();
        y = 18;
      }
      doc.text(line, margin, y);
      y += 3.8;
    }
    y += 2.5;

    // Bullets (Features)
    proj.features.forEach((feat) => {
      if (y > pageHeight - 15) {
        doc.addPage();
        y = 18;
      }

      // Small custom colored bullet
      doc.setFillColor(6, 182, 212); // Cyan accent
      doc.circle(margin + 2.5, y - 1, 0.6, 'F');

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139); // Slate-500
      
      const bulletLines = doc.splitTextToSize(feat, contentWidth - 6);
      bulletLines.forEach((line: string, lIdx: number) => {
        if (y > pageHeight - 15) {
          doc.addPage();
          y = 18;
        }
        doc.text(line, margin + 5, y);
        y += 3.6;
      });
    });
    
    y += 3.5; // Gap between projects
  });

  // ==================== 6. CERTIFICATIONS ====================
  const activeCertifications = portfolioData.certifications.filter((c) => c.status === 'Certified');
  if (activeCertifications.length > 0) {
    drawSectionHeader('Professional Credentials & Certifications');
    
    activeCertifications.forEach((cert) => {
      if (y > pageHeight - 20) {
        doc.addPage();
        y = 18;
      }

      // Bullet pointer
      doc.setFillColor(79, 70, 229); // Indigo pointer
      doc.rect(margin + 1, y - 2, 2, 2, 'F');

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42); // Slate 900
      doc.text(`${cert.name}`, margin + 5, y);

      // Date / Issuer Right-aligned
      const placeText = `${cert.issuer} (${cert.date})`;
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      doc.text(placeText, margin + contentWidth - doc.getTextWidth(placeText), y);
      
      y += 4;
      
      if (cert.id && cert.id !== 'PENDING') {
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(148, 163, 184); // Slate 400
        doc.text(`Credential Identification Node ID: ${cert.id}`, margin + 5, y);
        y += 4.5;
      } else {
        y += 2;
      }
    });
    y += 2;
  }

  // ==================== 7. KEY ACHIEVEMENTS ====================
  if (portfolioData.achievements && portfolioData.achievements.length > 0) {
    drawSectionHeader('Selected Milestones & Achievements');

    portfolioData.achievements.forEach((ach) => {
      if (y > pageHeight - 20) {
        doc.addPage();
        y = 18;
      }

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      doc.text(`• ${ach.title}:`, margin, y);

      const labelWidth = doc.getTextWidth(`• ${ach.title}: `);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);

      const achLines = doc.splitTextToSize(ach.description, contentWidth - labelWidth - 1);
      achLines.forEach((line: string, index: number) => {
        if (y > pageHeight - 15) {
          doc.addPage();
          y = 18;
        }
        const xOffset = index === 0 ? margin + labelWidth + 1 : margin + 4;
        doc.text(line, xOffset, y);
        y += 3.8;
      });

      y += 1.5;
    });
  }

  // Draw Page Numbering system on footer of all pages
  addPageNumbers();

  // Save the document
  const fileName = `${portfolioData.profile.name.replace(/\s+/g, '_')}_Resume.pdf`;
  doc.save(fileName);
}
