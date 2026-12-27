package com.mvp.jobportal.subscription.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.mvp.jobportal.subscription.entity.Payment;
import com.mvp.jobportal.subscription.enums.PaymentStatus;

public interface PaymentRepository extends JpaRepository<Payment, UUID> {

    Optional<Payment> findByGatewayOrderId(String gatewayOrderId);

    Optional<Payment> findByGatewayTransactionId(String gatewayTransactionId);

    boolean existsBySubscription_IdAndStatus(UUID subscriptionId, PaymentStatus status);

    List<Payment> findBySubscription_IdAndSubscription_User_IdOrderByCreatedAtDesc(
            UUID subscriptionId,
            UUID userId);

    Optional<Payment> findFirstBySubscription_IdAndStatusOrderByCreatedAtDesc(
            UUID subscriptionId,
            PaymentStatus status);

    List<Payment> findByStatusAndPaidAtGreaterThanEqualOrderByPaidAtAsc(
            PaymentStatus status,
            LocalDateTime since);

    @Query("""
            SELECT p.subscription.user.id,
                   p.subscription.user.firstName,
                   p.subscription.user.lastName,
                   p.subscription.user.email,
                   COALESCE(SUM(p.amount), 0),
                   COALESCE(SUM(p.gatewayFee), 0),
                   COALESCE(SUM(p.gatewayTax), 0),
                   COALESCE(SUM(p.netAmount), 0),
                   COUNT(p.id),
                   MAX(p.paidAt)
            FROM Payment p
            WHERE p.status = :status
            GROUP BY p.subscription.user.id,
                     p.subscription.user.firstName,
                     p.subscription.user.lastName,
                     p.subscription.user.email
            ORDER BY COALESCE(SUM(p.amount), 0) DESC
            """)
    Page<Object[]> findTopPayers(@Param("status") PaymentStatus status, Pageable pageable);
}