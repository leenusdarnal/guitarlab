import { describe, expect, it } from 'vitest';
import curriculumRelease from '../../../content/curriculum/release.json';
import {
  ACTIVE_CURRICULUM_RELEASE_ID,
  SKILL_CATALOG_VERSION,
  getSkillCategoryDisplayName,
  getSkillDescription,
  listCurriculumSkills,
  listLessonsForSkill,
  listSkillsForLessons
} from './skill-catalog';

describe('versioned curriculum skill catalogue', () => {
  it('exposes the current local release and a stable set of canonical skill IDs', () => {
    const skills = listCurriculumSkills();
    expect(ACTIVE_CURRICULUM_RELEASE_ID).toBe(curriculumRelease.id);
    expect(SKILL_CATALOG_VERSION).toBe('1.0.1');
    expect(skills).toHaveLength(35);
    expect(skills.map((skill) => skill.id)).toContain('instrument.fretting');
    expect(new Set(skills.map((skill) => skill.id)).size).toBe(35);
    expect(skills).toEqual(
      [...skills].sort((left, right) => left.id.localeCompare(right.id))
    );
  });

  it('limits a learner to skills explicitly attached to reached Year 1 lessons', () => {
    expect(
      listSkillsForLessons(['y1-w01-lesson']).map((skill) => skill.id)
    ).toEqual(['instrument.posture', 'instrument.tuning']);
    expect(listSkillsForLessons(['unknown-lesson'])).toEqual([]);
  });

  it('links skills only to lessons that explicitly include their skill ID', () => {
    expect(listLessonsForSkill('instrument.tuning')).toEqual([
      expect.objectContaining({
        id: 'y1-w01-lesson',
        week: 1,
        title: 'Meet your guitar'
      })
    ]);
    expect(listLessonsForSkill('unknown-skill')).toEqual([]);
  });

  it('provides a published description for catalogue skills', () => {
    expect(getSkillDescription('instrument.tuning')).toEqual(
      expect.any(String)
    );
    expect(getSkillDescription('unknown-skill')).toBeNull();
  });

  it('resolves category labels without inventing unknown categories', () => {
    expect(getSkillCategoryDisplayName('rhythm')).toBe('Rhythm');
    expect(getSkillCategoryDisplayName('future-category')).toBe(
      'future-category'
    );
  });
});
