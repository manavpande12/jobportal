package com.mvp.jobportal.revenue.service.impl;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Month;
import java.time.format.DateTimeFormatter;
import java.time.format.TextStyle;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobportal.common.dto.PageResponse;
import com.mvp.jobportal.revenue.dto.RevenueOverviewResponse;
import com.mvp.jobportal.revenue.dto.RevenuePeriodSummary;
import com.mvp.jobportal.revenue.dto.RevenueTrendPoint;
import com.mvp.jobportal.revenue.dto.TopPayerResponse;
import com.mvp.jobportal.revenue.service.AdminRevenueService;
import com.mvp.jobportal.subscription.entity.Payment;
import com.mvp.jobportal.subscription.enums.PaymentStatus;
import com.mvp.jobportal.subscription.repository.PaymentRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminRevenueServiceImpl implements AdminRevenueService {

    private static final DateTimeFormatter DAY_LABEL = DateTimeFormatter.ofPattern("dd MMM");
    private final PaymentRepository paymentRepository;

    @Override
    public RevenueOverviewResponse getOverview(String range, Integer year) {
        String normalizedRange = normalizeRange(range);
        LocalDate today = LocalDate.now();
        int selectedYear = (year != null && year >= 2000 && year <= today.getYear() + 1) ? year : today.getYear();

        LocalDateTime startOfToday = today.atStartOfDay();
        LocalDateTime startOf7Days = today.minusDays(6).atStartOfDay();
        LocalDateTime startOfMonth = today.withDayOfMonth(1).atStartOfDay();
        LocalDateTime startOfSelectedYear = LocalDate.of(selectedYear, 1, 1).atStartOfDay();
        LocalDateTime endOfSelectedYear = LocalDate.of(selectedYear, 12, 31).atTime(23, 59, 59);

        LocalDateTime earliest = startOfSelectedYear.isBefore(startOf7Days) ? startOfSelectedYear : startOf7Days;
        List<Payment> payments = paymentRepository
                .findByStatusAndPaidAtGreaterThanEqualOrderByPaidAtAsc(PaymentStatus.SUCCESS, earliest);

        return RevenueOverviewResponse.builder()
                .range(normalizedRange)
                .year(selectedYear)
                .today(summarizeBetween(payments, startOfToday, null))
                .last7Days(summarizeBetween(payments, startOf7Days, null))
                .thisMonth(summarizeBetween(payments, startOfMonth, null))
                .thisYear(summarizeBetween(payments, startOfSelectedYear, endOfSelectedYear))
                .trend(buildTrend(payments, normalizedRange, today, selectedYear))
                .build();
    }

    @Override
    public PageResponse<TopPayerResponse> getTopPayers(int page, int size) {
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 50);

        Page<Object[]> result = paymentRepository.findTopPayers(
                PaymentStatus.SUCCESS,
                PageRequest.of(safePage, safeSize));

        Page<TopPayerResponse> mapped = result.map(row -> TopPayerResponse.builder()
                .userId((UUID) row[0])
                .fullName(((String) row[1] + " " + (String) row[2]).trim())
                .email((String) row[3])
                .totalPaid(toBigDecimal(row[4]))
                .totalFee(toBigDecimal(row[5]))
                .totalTax(toBigDecimal(row[6]))
                .netAmount(toBigDecimal(row[7]))
                .paymentCount(((Number) row[8]).longValue())
                .lastPaidAt((LocalDateTime) row[9])
                .build());

        return PageResponse.of(mapped);
    }

    private String normalizeRange(String range) {
        if (range == null) return "month";
        return switch (range.toLowerCase(Locale.ROOT)) {
            case "today", "7d", "month", "year" -> range.toLowerCase(Locale.ROOT);
            default -> "month";
        };
    }

    private RevenuePeriodSummary summarizeBetween(List<Payment> payments, LocalDateTime since, LocalDateTime until) {
        BigDecimal gross = BigDecimal.ZERO;
        BigDecimal fee = BigDecimal.ZERO;
        BigDecimal tax = BigDecimal.ZERO;
        BigDecimal net = BigDecimal.ZERO;
        long count = 0;

        for (Payment p : payments) {
            if (p.getPaidAt() == null || p.getPaidAt().isBefore(since)) continue;
            if (until != null && p.getPaidAt().isAfter(until)) continue;

            BigDecimal amount = safe(p.getAmount());
            BigDecimal pFee = safe(p.getGatewayFee());
            BigDecimal pTax = safe(p.getGatewayTax());
            BigDecimal pNet = p.getNetAmount() != null ? p.getNetAmount() : amount.subtract(pFee);

            gross = gross.add(amount);
            fee = fee.add(pFee);
            tax = tax.add(pTax);
            net = net.add(pNet);
            count++;
        }

        return RevenuePeriodSummary.builder()
                .gross(gross)
                .fee(fee)
                .tax(tax)
                .net(net)
                .count(count)
                .build();
    }

    private List<RevenueTrendPoint> buildTrend(List<Payment> payments, String range, LocalDate today, int selectedYear) {
        Map<String, Bucket> buckets = new LinkedHashMap<>();

        if ("today".equals(range)) {
            for (int hour = 0; hour < 24; hour += 3) {
                buckets.put(String.format("%02dh", hour), new Bucket());
            }
            LocalDateTime start = today.atStartOfDay();
            for (Payment p : payments) {
                if (p.getPaidAt() == null || p.getPaidAt().isBefore(start)) continue;
                int slot = (p.getPaidAt().getHour() / 3) * 3;
                buckets.get(String.format("%02dh", slot)).add(p);
            }
        } else if ("7d".equals(range)) {
            for (int i = 6; i >= 0; i--) {
                buckets.put(today.minusDays(i).format(DAY_LABEL), new Bucket());
            }
            LocalDateTime start = today.minusDays(6).atStartOfDay();
            for (Payment p : payments) {
                if (p.getPaidAt() == null || p.getPaidAt().isBefore(start)) continue;
                Bucket b = buckets.get(p.getPaidAt().toLocalDate().format(DAY_LABEL));
                if (b != null) b.add(p);
            }
        } else if ("year".equals(range)) {
            for (Month month : Month.values()) {
                buckets.put(month.getDisplayName(TextStyle.SHORT, Locale.ENGLISH), new Bucket());
            }
            for (Payment p : payments) {
                if (p.getPaidAt() == null || p.getPaidAt().getYear() != selectedYear) continue;
                String label = p.getPaidAt().getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
                Bucket b = buckets.get(label);
                if (b != null) b.add(p);
            }
        } else {
            int daysInMonth = today.getDayOfMonth();
            for (int day = 1; day <= daysInMonth; day++) {
                buckets.put(String.valueOf(day), new Bucket());
            }
            LocalDateTime start = today.withDayOfMonth(1).atStartOfDay();
            for (Payment p : payments) {
                if (p.getPaidAt() == null || p.getPaidAt().isBefore(start)) continue;
                Bucket b = buckets.get(String.valueOf(p.getPaidAt().getDayOfMonth()));
                if (b != null) b.add(p);
            }
        }

        List<RevenueTrendPoint> points = new ArrayList<>();
        buckets.forEach((label, b) -> points.add(RevenueTrendPoint.builder()
                .label(label)
                .gross(b.gross)
                .net(b.net)
                .count(b.count)
                .build()));
        return points;
    }

    private BigDecimal safe(BigDecimal value) {
        return value != null ? value : BigDecimal.ZERO;
    }

    private BigDecimal toBigDecimal(Object value) {
        if (value instanceof BigDecimal bd) return bd;
        if (value instanceof Number n) return BigDecimal.valueOf(n.doubleValue());
        return BigDecimal.ZERO;
    }

    private static class Bucket {
        BigDecimal gross = BigDecimal.ZERO;
        BigDecimal net = BigDecimal.ZERO;
        long count = 0;

        void add(Payment p) {
            BigDecimal amount = p.getAmount() != null ? p.getAmount() : BigDecimal.ZERO;
            BigDecimal fee = p.getGatewayFee() != null ? p.getGatewayFee() : BigDecimal.ZERO;
            BigDecimal pNet = p.getNetAmount() != null ? p.getNetAmount() : amount.subtract(fee);
            gross = gross.add(amount);
            net = net.add(pNet);
            count++;
        }
    }
}
