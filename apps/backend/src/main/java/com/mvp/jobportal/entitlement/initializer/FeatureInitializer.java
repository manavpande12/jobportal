package com.mvp.jobportal.entitlement.initializer;

import java.util.Objects;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobportal.entitlement.entity.FeatureDefinition;
import com.mvp.jobportal.entitlement.enums.FeatureKey;
import com.mvp.jobportal.entitlement.repository.FeatureDefinitionRepository;

import lombok.RequiredArgsConstructor;

@Component
@Order(1)
@RequiredArgsConstructor
public class FeatureInitializer implements CommandLineRunner {

    private final FeatureDefinitionRepository featureDefinitionRepository;

    @Override
    @Transactional
    public void run(String... args) {
        for (FeatureKey key : FeatureKey.values()) {
            String keyName = key.name();
            FeatureDefinition existing = featureDefinitionRepository.findByFeatureKey(keyName).orElse(null);

            if (existing == null) {
                featureDefinitionRepository.save(FeatureDefinition.builder()
                        .featureKey(keyName)
                        .label(key.getLabel())
                        .description(key.getDescription())
                        .defaultValue(key.getDefaultValue())
                        .builtIn(true)
                        .build());
                continue;
            }

            if (!existing.isBuiltIn()
                    || !Objects.equals(existing.getLabel(), key.getLabel())
                    || !Objects.equals(existing.getDescription(), key.getDescription())
                    || !Objects.equals(existing.getDefaultValue(), key.getDefaultValue())) {
                existing.setBuiltIn(true);
                existing.setLabel(key.getLabel());
                existing.setDescription(key.getDescription());
                existing.setDefaultValue(key.getDefaultValue());
                featureDefinitionRepository.save(existing);
            }
        }
    }
}
