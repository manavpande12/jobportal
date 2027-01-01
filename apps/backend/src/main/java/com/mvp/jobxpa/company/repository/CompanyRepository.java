package com.mvp.jobxpa.company.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import com.mvp.jobxpa.company.entity.Company;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface CompanyRepository extends JpaRepository<Company, UUID>, JpaSpecificationExecutor<Company> {
    Optional<Company> findByName(String name);

    Optional<Company> findByCreatedBy_IdAndDeletedFalse(UUID id);

    Optional<Company> findByIdAndDeletedFalse(UUID id);

    Optional<Company> findBySlugAndDeletedFalse(String slug);

    Optional<Company> findBySlug(String slug);

    List<Company> findTop10ByNameContainingIgnoreCaseAndDeletedFalse(String name);

    boolean existsBySlug(String slug);
}