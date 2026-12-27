package com.mvp.jobportal.entitlement.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum FeatureKey {
    FEATURED_BADGE(
            "Featured Candidate Badge",
            "Shows a Featured badge on the candidate dashboard, public profile, and applicant cards.",
            "true"),
    HIGHLIGHTED_PROFILE(
            "Highlighted Candidate Profile",
            "Highlights candidate cards with a featured border and ring for recruiters.",
            "true"),
    EARLY_JOB_ACCESS(
            "Early Job Access",
            "Grants immediate access to newly published jobs before the public release window (value = hours).",
            "7");

    private final String label;
    private final String description;
    private final String defaultValue;
}
