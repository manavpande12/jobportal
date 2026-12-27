package com.mvp.jobportal.entitlement.entity;

import java.time.LocalDateTime;
import java.util.UUID;

import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "user_entitlements", indexes = {
        @Index(name = "idx_entitlement_user_feature", columnList = "user_id, feature_key"),
        @Index(name = "idx_entitlement_subscription", columnList = "source_subscription_id"),
        @Index(name = "idx_entitlement_expires", columnList = "expires_at")
})
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserEntitlement {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "user_id", nullable = false)
    private UUID userId;

    @Column(name = "feature_key", nullable = false, length = 50)
    private String featureKey;

    @Column(name = "feature_value", length = 100)
    private String featureValue;

    @Column(name = "source_subscription_id", nullable = false)
    private UUID sourceSubscriptionId;

    @Column(name = "expires_at")
    private LocalDateTime expiresAt;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
