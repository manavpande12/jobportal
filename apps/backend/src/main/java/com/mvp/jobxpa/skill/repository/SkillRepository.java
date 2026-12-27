package com.mvp.jobxpa.skill.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mvp.jobxpa.skill.entity.Skill;

import java.util.Optional;

public interface SkillRepository extends JpaRepository<Skill, Long> {

    Optional<Skill> findByName(String name);
}