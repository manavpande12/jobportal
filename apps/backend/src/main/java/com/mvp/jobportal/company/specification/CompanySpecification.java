package com.mvp.jobportal.company.specification;

import org.springframework.data.jpa.domain.Specification;

import com.mvp.jobportal.admin.dto.CompanyFilterRequest;
import com.mvp.jobportal.company.entity.Company;

import jakarta.persistence.criteria.Predicate;

public class CompanySpecification {
    public static Specification<Company> filter(CompanyFilterRequest request) {
        return (root, query, cb) -> {
            Predicate predicate = cb.conjunction();
            if (request.status() != null) {
                predicate = cb.and(predicate, cb.equal(root.get("status"), request.status()));
            }

            if (request.deleted() != null) {
                predicate = cb.and(predicate, cb.equal(root.get("deleted"), request.deleted()));
            }

            if (request.search() != null && !request.search().isBlank()) {
                String search = "%" + request.search().trim().toLowerCase() + "%";
                Predicate name = cb.like(cb.lower(root.get("name")), search);
                Predicate slug = cb.like(cb.lower(root.get("slug")), search);
                predicate = cb.and(predicate, cb.or(name, slug));
            }
            return predicate;
        };
    }
}
