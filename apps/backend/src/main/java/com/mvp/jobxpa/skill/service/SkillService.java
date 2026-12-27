package com.mvp.jobxpa.skill.service;

import java.util.List;
import java.util.Set;

import com.mvp.jobxpa.skill.dto.SkillResponse;
import com.mvp.jobxpa.skill.entity.Skill;

public interface SkillService {
    List<SkillResponse> getSkills();

    Set<Skill> getValidatedSkills(Set<Long> skillIds);
}