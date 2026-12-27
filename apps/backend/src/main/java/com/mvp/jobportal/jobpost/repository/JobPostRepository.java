package com.mvp.jobportal.jobpost.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.mvp.jobportal.jobpost.entity.JobPost;
import com.mvp.jobportal.jobpost.enums.JobPostStatus;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface JobPostRepository extends JpaRepository<JobPost, UUID>, JpaSpecificationExecutor<JobPost> {

      @Query("""
                  SELECT DISTINCT jp
                  FROM JobPost jp
                  LEFT JOIN FETCH jp.createdBy
                  LEFT JOIN FETCH jp.company
                  LEFT JOIN FETCH jp.skills
                  WHERE jp.id = :id
                  AND jp.createdBy.id = :userId
                  AND jp.company.id = :companyId
                  AND jp.createdBy.deleted = false
                  """)
      Optional<JobPost> findOwnedDetailedByJobPostIdAndUserIdAndCompanyId(
                  @Param("id") UUID id,
                  @Param("userId") UUID userId,
                  @Param("companyId") UUID companyId);

      @Query("""
                  SELECT DISTINCT jp
                  FROM JobPost jp
                  LEFT JOIN FETCH jp.createdBy
                  LEFT JOIN FETCH jp.company
                  LEFT JOIN FETCH jp.skills
                  WHERE jp.createdBy.id = :userId
                  AND jp.createdBy.deleted = false
                  """)
      List<JobPost> findOwnedDetailedByUserId(UUID userId);

      @Query("""
                  SELECT DISTINCT jp
                  FROM JobPost jp
                  LEFT JOIN FETCH jp.createdBy
                  LEFT JOIN FETCH jp.company
                  LEFT JOIN FETCH jp.skills
                  WHERE jp.id = :jobPostId
                  AND jp.status = com.mvp.jobportal.jobpost.enums.JobPostStatus.ACTIVE
                  AND jp.createdBy.deleted = false
                  """)
      Optional<JobPost> findPublicDetailedById(UUID jobPostId);

      @Query("""
                  SELECT DISTINCT jp
                  FROM JobPost jp
                  LEFT JOIN FETCH jp.createdBy
                  LEFT JOIN FETCH jp.company
                  LEFT JOIN FETCH jp.skills
                  WHERE jp.id = :id
                  AND jp.company.id = :companyId
                  AND jp.createdBy.deleted = false
                  """)
      Optional<JobPost> findDetailedByJobPostIdAndCompanyId(
                  @Param("id") UUID id,
                  @Param("companyId") UUID companyId);

      @EntityGraph(attributePaths = { "createdBy", "company", "skills" })
      @Query("""
                  SELECT jp
                  FROM JobPost jp
                  WHERE jp.company.id = :companyId
                  AND jp.deleted = false
                  AND (:status IS NULL OR jp.status = :status)
                  AND (:search IS NULL OR :search = '' OR LOWER(jp.title) LIKE LOWER(CONCAT('%', :search, '%')))
                  AND (
                        :recruiterName IS NULL OR :recruiterName = ''
                        OR LOWER(CONCAT(jp.createdBy.firstName, ' ', jp.createdBy.lastName)) LIKE LOWER(CONCAT('%', :recruiterName, '%'))
                        OR LOWER(jp.createdBy.firstName) LIKE LOWER(CONCAT('%', :recruiterName, '%'))
                        OR LOWER(jp.createdBy.lastName) LIKE LOWER(CONCAT('%', :recruiterName, '%'))
                  )
                  """)
      Page<JobPost> findByCompanyWithFilters(
                  @Param("companyId") UUID companyId,
                  @Param("status") JobPostStatus status,
                  @Param("search") String search,
                  @Param("recruiterName") String recruiterName,
                  Pageable pageable);

      @EntityGraph(attributePaths = { "createdBy", "company", "skills" })
      @Query("""
                  SELECT jp
                  FROM JobPost jp
                  WHERE jp.createdBy.id = :createdById
                  AND jp.company.id = :companyId
                  AND jp.deleted = false
                  AND (:status IS NULL OR jp.status = :status)
                  AND (:search IS NULL OR :search = '' OR LOWER(jp.title) LIKE LOWER(CONCAT('%', :search, '%')))
                  """)
      Page<JobPost> findByCreatedByAndCompanyWithFilters(
                  @Param("createdById") UUID createdById,
                  @Param("companyId") UUID companyId,
                  @Param("status") JobPostStatus status,
                  @Param("search") String search,
                  Pageable pageable);

      @EntityGraph(attributePaths = { "createdBy", "company", "skills" })
      Page<JobPost> findByCreatedBy_Id(UUID createdById, Pageable pageable);

      @EntityGraph(attributePaths = { "createdBy", "company", "skills" })
      Page<JobPost> findByCreatedBy_IdAndStatus(UUID createdById, JobPostStatus status, Pageable pageable);

      @EntityGraph(attributePaths = { "company", "skills", "createdBy" })
      @Query("""
                  SELECT jp
                  FROM JobPost jp
                  WHERE jp.company.id = :companyId
                  AND jp.status = com.mvp.jobportal.jobpost.enums.JobPostStatus.ACTIVE
                  AND jp.deleted = false
                  ORDER BY jp.publishedOn DESC NULLS LAST, jp.createdAt DESC
                  """)
      List<JobPost> findTopActiveByCompanyId(
                  @Param("companyId") UUID companyId,
                  Pageable pageable);

      @EntityGraph(attributePaths = { "company", "skills", "createdBy" })
      @Query("""
                  SELECT jp
                  FROM JobPost jp
                  WHERE jp.company.id = :companyId
                  AND jp.status = com.mvp.jobportal.jobpost.enums.JobPostStatus.ACTIVE
                  AND jp.deleted = false
                  AND COALESCE(jp.publishedOn, jp.createdAt) <= :publishedBefore
                  ORDER BY jp.publishedOn DESC NULLS LAST, jp.createdAt DESC
                  """)
      List<JobPost> findTopActiveByCompanyIdPublishedBefore(
                  @Param("companyId") UUID companyId,
                  @Param("publishedBefore") LocalDateTime publishedBefore,
                  Pageable pageable);

      @EntityGraph(attributePaths = { "company", "skills", "createdBy" })
      Page<JobPost> findAll(Specification<JobPost> spec, Pageable pageable);

      Optional<JobPost> findByIdAndDeletedFalseAndCreatedBy_DeletedFalse(UUID id);
}