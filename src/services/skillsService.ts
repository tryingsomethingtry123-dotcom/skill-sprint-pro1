import { supabase } from '@/integrations/supabase/client';
import { generateSkillAnalysis } from '@/lib/ai';

export interface Skill {
  id: string;
  user_id: string;
  skill_name: string;
  score: number;
  created_at: string;
}

export interface SkillInsert {
  user_id: string;
  skill_name: string;
  score: number;
}

export interface ServiceResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

export class SkillsService {
  // Get all skills for the current user
  static async getSkills(): Promise<ServiceResult<Skill[]>> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated',
        };
      }

      const { data: skills, error } = await supabase
        .from('skills')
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
        data: skills || [],
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      };
    }
  }

  // Add a new skill
  static async addSkill(skillName: string, score: number): Promise<ServiceResult<Skill>> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated',
        };
      }

      const { data: skill, error } = await supabase
        .from('skills')
        .insert({
          user_id: user.id,
          skill_name: skillName,
          score: score,
        })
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
        data: skill,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      };
    }
  }

  // Update a skill score
  static async updateSkillScore(skillId: string, score: number): Promise<ServiceResult<Skill>> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated',
        };
      }

      const { data: skill, error } = await supabase
        .from('skills')
        .update({ score })
        .eq('id', skillId)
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
        data: skill,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      };
    }
  }

  // Delete a skill
  static async deleteSkill(skillId: string): Promise<ServiceResult<void>> {
    try {
      const user = await this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated',
        };
      }

      const { error } = await supabase
        .from('skills')
        .delete()
        .eq('id', skillId)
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

  // Analyze skills using AI
  static async analyzeSkills(skills: string[]): Promise<ServiceResult<any>> {
    try {
      const result = await generateSkillAnalysis(skills);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error || 'Failed to analyze skills',
        };
      }

      // Try to parse the JSON response
      try {
        const analysis = JSON.parse(result.data || '{}');
        return {
          success: true,
          data: analysis,
        };
      } catch (parseError) {
        // If JSON parsing fails, return the raw text
        return {
          success: true,
          data: { raw_analysis: result.data },
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      };
    }
  }

  // Get average skill score
  static async getAverageScore(): Promise<ServiceResult<number>> {
    try {
      const skillsResult = await this.getSkills();
      
      if (!skillsResult.success || !skillsResult.data) {
        return {
          success: false,
          error: 'Failed to fetch skills',
        };
      }

      const skills = skillsResult.data;
      if (skills.length === 0) {
        return {
          success: true,
          data: 0,
        };
      }

      const averageScore = skills.reduce((sum, skill) => sum + skill.score, 0) / skills.length;
      
      return {
        success: true,
        data: Math.round(averageScore),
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
