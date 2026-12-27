package com.mvp.jobportal.common.geo;

import lombok.Builder;

@Builder
public record CurrencyInfoResponse(
        String currency,
        String countryCode,
        String symbol) {
}
