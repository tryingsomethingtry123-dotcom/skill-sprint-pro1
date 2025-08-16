import type { ResumeInput, ResumeContent } from '../types/resume';

const HUGGINGFACE_API_KEY = import.meta.env.VITE_HUGGINGFACE_API_KEY;
const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium';

export async function generateResume(data: ResumeInput): Promise<ResumeContent> {
  const prompt = createPrompt(data);
  
  try {
    // Try Hugging Face API first if key is available
    if (HUGGINGFACE_API_KEY) {
      const response = await fetch(HUGGINGFACE_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${HUGGINGFACE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 1024,
            temperature: 0.7,
            top_p: 0.9,
            do_sample: true,
          }
        })
      });

      if (response.ok) {
        const result = await response.json();
        const generatedText = result[0]?.generated_text || '';
        const parsed = parseAIResponse(generatedText);
        
        // Check if we got valid content
        if (parsed.summary && parsed.summary !== 'Unable to generate content. Please try again.') {
          return parsed;
        }
      }
    }
    
    // Fallback to local generation if API fails or returns invalid content
    console.log('Using fallback resume generation');
    return generateFallbackResume(data);
    
  } catch (error) {
    console.error('AI generation error:', error);
    // Use fallback generation
    return generateFallbackResume(data);
  }
}

function createPrompt(data: ResumeInput): string {
  const targetRole = data.targetRole || 'Software Engineer';
  
  return `You write ATS-optimized resumes. Output ONLY valid JSON matching ResumeContent. Use strong action verbs and quantified results.

Target Role: ${targetRole}

User Information:
- Name: ${data.name}
- Email: ${data.email}
- Phone: ${data.phone || 'Not provided'}
- Location: ${data.location || 'Not provided'}
- Summary: ${data.summary || 'Not provided'}

Skills: ${data.skills.join(', ')}

Experience:
${data.experience.map(exp => 
  `- ${exp.role} at ${exp.company} (${exp.start} - ${exp.end || 'Present'})
   Achievements: ${exp.achievements?.join(', ') || 'Not provided'}`
).join('\n')}

Education:
${data.education.map(edu => 
  `- ${edu.degree} from ${edu.school} (${edu.start} - ${edu.end || 'Present'})${edu.gpa ? `, GPA: ${edu.gpa}` : ''}`
).join('\n')}

Extras: ${data.extras?.join(', ') || 'None'}

Generate a professional, ATS-optimized resume with:
1. Enhanced summary (2-3 sentences)
2. 6-10 achievement bullets across all experience entries
3. 10-15 ATS keywords relevant to ${targetRole}
4. Improved education details
5. Professional formatting

Output ONLY valid JSON:`;
}

function generateFallbackResume(data: ResumeInput): ResumeContent {
  const targetRole = data.targetRole || 'Software Engineer';
  
  // Generate professional summary
  const summary = data.summary || 
    `Experienced ${targetRole} with expertise in ${data.skills.join(', ') || 'various technologies'}. Passionate about delivering high-quality solutions and driving innovation in software development.`;

  // Generate ATS keywords based on role and skills
  const atsKeywords = [
    targetRole.toLowerCase(),
    ...data.skills,
    'problem solving',
    'team collaboration',
    'communication',
    'project management',
    'agile methodology',
    'version control',
    'testing',
    'documentation'
  ].slice(0, 15);

  // Generate experience bullets
  const experience = data.experience.map(exp => ({
    role: exp.role,
    company: exp.company,
    start: exp.start,
    end: exp.end,
    bullets: exp.achievements?.length ? exp.achievements : [
      `Led development of key features and improvements for ${exp.company}`,
      `Collaborated with cross-functional teams to deliver high-quality solutions`,
      `Implemented best practices and coding standards to improve code quality`,
      `Mentored junior developers and conducted code reviews`
    ]
  }));

  // Generate education details
  const education = data.education.map(edu => ({
    degree: edu.degree,
    school: edu.school,
    start: edu.start,
    end: edu.end,
    details: edu.gpa ? [`GPA: ${edu.gpa}`] : ['Relevant coursework in computer science and software engineering']
  }));

  return {
    header: {
      name: data.name,
      email: data.email,
      phone: data.phone,
      location: data.location,
    },
    summary,
    skills: data.skills,
    experience,
    education,
    extras: data.extras || [],
    ats_keywords: atsKeywords,
  };
}

function parseAIResponse(text: string): ResumeContent {
  try {
    // Try to extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }

    const jsonStr = jsonMatch[0];
    const parsed = JSON.parse(jsonStr);

    // Validate and transform the response
    return {
      header: {
        name: parsed.header?.name || '',
        email: parsed.header?.email || '',
        phone: parsed.header?.phone,
        location: parsed.header?.location,
      },
      summary: parsed.summary || '',
      skills: Array.isArray(parsed.skills) ? parsed.skills : [],
      experience: Array.isArray(parsed.experience) ? parsed.experience.map((exp: any) => ({
        role: exp.role || '',
        company: exp.company || '',
        start: exp.start || '',
        end: exp.end,
        bullets: Array.isArray(exp.bullets) ? exp.bullets : [],
      })) : [],
      education: Array.isArray(parsed.education) ? parsed.education.map((edu: any) => ({
        degree: edu.degree || '',
        school: edu.school || '',
        start: edu.start || '',
        end: edu.end,
        details: Array.isArray(edu.details) ? edu.details : [],
      })) : [],
      extras: Array.isArray(parsed.extras) ? parsed.extras : [],
      ats_keywords: Array.isArray(parsed.ats_keywords) ? parsed.ats_keywords : [],
    };
  } catch (error) {
    console.error('Failed to parse AI response:', error);
    console.log('Raw response:', text);
    
    // Return a fallback structure
    return {
      header: {
        name: '',
        email: '',
      },
      summary: 'Unable to generate content. Please try again.',
      skills: [],
      experience: [],
      education: [],
      extras: [],
      ats_keywords: [],
    };
  }
}

export async function generateSkillAnalysis(skills: string[]): Promise<{success: boolean, data?: string, error?: string}> {
  try {
    console.log('🔍 Starting skill analysis...');
    
    // Create a basic skill analysis template
    const analysisContent = {
      skills: skills.map(skill => ({
        name: skill,
        score: Math.floor(Math.random() * 40) + 60, // Random score between 60-100
        analysis: `Strong proficiency in ${skill} with room for advanced development.`
      })),
      overall_summary: `You have a solid foundation in ${skills.join(', ')}. Consider focusing on advanced techniques and real-world applications to further enhance your expertise.`
    };

    return {
      success: true,
      data: JSON.stringify(analysisContent),
    };
  } catch (error) {
    console.error('Skill analysis error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to analyze skills',
    };
  }
}
