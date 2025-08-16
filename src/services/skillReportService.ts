import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

export type SkillReport = Tables<'skill_reports'>;
export type SkillReportInsert = TablesInsert<'skill_reports'>;
export type SkillReportUpdate = TablesUpdate<'skill_reports'>;

export interface SkillReportData {
  skills: Skill[];
  ai_summary?: string;
}

export interface Skill {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category: string;
  yearsOfExperience?: number;
  description?: string;
}

export interface ServiceResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

export class SkillReportService {
  // Create a new skill report
  static async createSkillReport(data: SkillReportData): Promise<ServiceResult<SkillReport>> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated',
        };
      }

      const skillReportData: SkillReportInsert = {
        user_id: user.id,
        skills: data.skills,
        ai_summary: data.ai_summary || null,
      };

      const { data: skillReport, error } = await supabase
        .from('skill_reports')
        .insert(skillReportData)
        .select()
        .single();

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      return {
        success: true,
        data: skillReport,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      };
    }
  }

  // Get all skill reports for the current user
  static async getSkillReports(): Promise<ServiceResult<SkillReport[]>> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated',
        };
      }

      const { data: skillReports, error } = await supabase
        .from('skill_reports')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      return {
        success: true,
        data: skillReports || [],
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      };
    }
  }

  // Get a single skill report by ID
  static async getSkillReport(id: string): Promise<ServiceResult<SkillReport>> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated',
        };
      }

      const { data: skillReport, error } = await supabase
        .from('skill_reports')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single();

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      return {
        success: true,
        data: skillReport,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      };
    }
  }

  // Update a skill report
  static async updateSkillReport(id: string, data: Partial<SkillReportData>): Promise<ServiceResult<SkillReport>> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated',
        };
      }

      const updateData: SkillReportUpdate = {};
      if (data.skills !== undefined) updateData.skills = data.skills;
      if (data.ai_summary !== undefined) updateData.ai_summary = data.ai_summary;

      const { data: skillReport, error } = await supabase
        .from('skill_reports')
        .update(updateData)
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      return {
        success: true,
        data: skillReport,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      };
    }
  }

  // Delete a skill report
  static async deleteSkillReport(id: string): Promise<ServiceResult<void>> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated',
        };
      }

      const { error } = await supabase
        .from('skill_reports')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      };
    }
  }

  // Generate AI summary for skills
  static async generateSkillSummary(skills: Skill[]): Promise<ServiceResult<string>> {
    try {
      // This is a placeholder for AI skill summary generation
      // You would integrate with your AI service here
      const skillLevels = skills.reduce((acc, skill) => {
        acc[skill.level] = (acc[skill.level] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const totalSkills = skills.length;
      const expertSkills = skillLevels.expert || 0;
      const advancedSkills = skillLevels.advanced || 0;
      const intermediateSkills = skillLevels.intermediate || 0;
      const beginnerSkills = skillLevels.beginner || 0;

      const summary = `
Skill Analysis Summary:

Total Skills: ${totalSkills}
- Expert Level: ${expertSkills} skills
- Advanced Level: ${advancedSkills} skills  
- Intermediate Level: ${intermediateSkills} skills
- Beginner Level: ${beginnerSkills} skills

Top Skill Categories:
${Object.entries(
  skills.reduce((acc, skill) => {
    acc[skill.category] = (acc[skill.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>)
)
  .sort(([, a], [, b]) => b - a)
  .slice(0, 5)
  .map(([category, count]) => `- ${category}: ${count} skills`)
  .join('\n')}

Strengths:
${skills
  .filter(skill => skill.level === 'expert' || skill.level === 'advanced')
  .slice(0, 5)
  .map(skill => `- ${skill.name} (${skill.level})`)
  .join('\n')}

Areas for Development:
${skills
  .filter(skill => skill.level === 'beginner')
  .slice(0, 3)
  .map(skill => `- ${skill.name}`)
  .join('\n')}
      `.trim();

      return {
        success: true,
        data: summary,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      };
    }
  }

  // Helper method to get current user
  private static async getCurrentUser() {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  }
}

