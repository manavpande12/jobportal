package com.mvp.jobportal.user.specification;

import com.mvp.jobportal.admin.dto.UserFilterRequest;
import com.mvp.jobportal.user.entity.User;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

public class UserSpecification {

    public static Specification<User> filter(UserFilterRequest request) {

        return (root, query, cb) -> {
            Predicate predicate = cb.conjunction();
            if (request.deleted() != null) {
                predicate = cb.and(predicate, cb.equal(root.get("deleted"), request.deleted()));
            }
            if (request.role() != null) {
                predicate = cb.and(predicate, cb.equal(root.get("role"), request.role()));
            }
            if (request.search() != null && !request.search().isBlank()) {
                String search = "%" + request.search().trim().toLowerCase() + "%";
                Predicate firstName = cb.like(cb.lower(root.get("firstName")), search);
                Predicate lastName = cb.like(cb.lower(root.get("lastName")), search);
                Predicate email = cb.like(cb.lower(root.get("email")), search);
                predicate = cb.and(predicate, cb.or(firstName, lastName, email));
            }
            return predicate;
        };
    }
}