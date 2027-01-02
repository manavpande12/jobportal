package com.mvp.jobxpa.user.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.mvp.jobxpa.user.entity.User;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID>, JpaSpecificationExecutor<User> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    @Query("""
                SELECT u
                FROM User u
                WHERE u.id = :userId
                AND u.deleted = false
            """)
    Optional<User> findActiveUserById(@Param("userId") UUID id);

    @Query("""
                SELECT u.role, u.deleted, COUNT(u)
                FROM User u
                GROUP BY u.role, u.deleted
            """)
    List<Object[]> countGroupedByRoleAndDeleted();

}
