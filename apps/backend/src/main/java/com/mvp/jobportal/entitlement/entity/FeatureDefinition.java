package com.mvp.jobportal.entitlement.entity;

import java.util.UUID;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "feature_definitions", indexes = {
        @Index(name = "idx_feature_def_key", columnList = "feature_key", unique = true)
})
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FeatureDefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "feature_key", nullable = false, unique = true, length = 50)
    private String featureKey;

    @Column(nullable = false, length = 100)
    private String label;

    @Column(length = 255)
    private String description;

    @Column(length = 100)
    private String defaultValue;

    @Builder.Default
    @Column(nullable = false)
    private boolean builtIn = false;
}
