"use client";

import { CalendarDays, Crown, Search, Sparkles } from "lucide-react";
import clsx from "clsx";
import { Input } from "@/common/components/ui/input";
import { Button } from "@/common/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/common/components/ui/select";
import { hsl } from "@/common/constants/color";
import { APPLICATION_STATUS_CONFIG } from "@/features/application/types/application.types";
import { ApplicationFilterState } from "./ApplicantsView";
import { ApplicantsGuideDialog } from "./guide/ApplicantsGuideDialog";

type Props = {
  filter: ApplicationFilterState;
  onFilterChange: <K extends keyof ApplicationFilterState>(key: K, value: ApplicationFilterState[K]) => void;
  onClear: () => void;
};

const SKILL_MATCH_OPTIONS = [
  { value: "ALL", label: "Any Match" },
  { value: "25", label: "25%+ Match" },
  { value: "50", label: "50%+ Match" },
  { value: "75", label: "75%+ Match" },
  { value: "100", label: "100% Match" },
];

const DATE_OPTIONS = [
  { value: "ALL", label: "Any Time" },
  { value: "1", label: "Last 24h" },
  { value: "7", label: "Last 7 Days" },
  { value: "30", label: "Last 30 Days" },
];

export function ApplicantsFilter({ filter, onFilterChange, onClear }: Props) {
  const hasFilter =
    filter.search !== "" ||
    filter.status !== "ALL" ||
    filter.sort !== "NEWEST" ||
    filter.minSkillMatch !== "ALL" ||
    filter.appliedWithinDays !== "ALL" ||
    filter.featuredOnly;

  return (
    <div className="flex flex-col gap-2 rounded-xl border bg-background p-3">
      {/* Row 1: Search + Featured + Clear */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative h-10 min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={filter.search}
            onChange={(e) => onFilterChange("search", e.target.value)}
            placeholder="Search by job title, candidate, or email"
            className="h-full pl-10"
          />
        </div>

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onFilterChange("featuredOnly", !filter.featuredOnly)}
            className={clsx(
              "h-10 shrink-0 gap-1.5 px-3.5 text-xs font-semibold transition-colors",
              filter.featuredOnly && "highlight-featured border"
            )}
          >
            <Crown className="size-3.5" />
            Featured
          </Button>

          <Button
            type="button"
            variant="default"
            className="h-10 shrink-0 bg-card px-5 text-foreground"
            disabled={!hasFilter}
            onClick={onClear}
          >
            Clear
          </Button>

          <ApplicantsGuideDialog />
        </div>
      </div>

      {/* Row 2: Status, Skill Match, Date, Sort */}
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <Select value={filter.status} onValueChange={(value) => onFilterChange("status", value as ApplicationFilterState["status"])}>
          <SelectTrigger className="h-9! w-full text-xs">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-muted-foreground/60" />
                All Status
              </span>
            </SelectItem>
            {Object.entries(APPLICATION_STATUS_CONFIG).map(([key, status]) => {
              const Icon = status.icon;
              return (
                <SelectItem key={key} value={key}>
                  <span className="flex items-center gap-2">
                    <span
                      className="flex size-5 items-center justify-center rounded-md"
                      style={{
                        backgroundColor: hsl(status.color, 0.1),
                        color: hsl(status.color),
                      }}
                    >
                      <Icon className="size-3.5" />
                    </span>
                    <span>{status.label}</span>
                  </span>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>

        <Select value={filter.minSkillMatch} onValueChange={(value) => onFilterChange("minSkillMatch", value)}>
          <SelectTrigger className="h-9! w-full text-xs">
            <span className="flex items-center gap-1.5 truncate">
              <Sparkles className="size-3.5 shrink-0 text-muted-foreground" />
              <SelectValue placeholder="Any Match" />
            </span>
          </SelectTrigger>
          <SelectContent>
            {SKILL_MATCH_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} className="text-xs">
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filter.appliedWithinDays} onValueChange={(value) => onFilterChange("appliedWithinDays", value)}>
          <SelectTrigger className="h-9! w-full text-xs">
            <span className="flex items-center gap-1.5 truncate">
              <CalendarDays className="size-3.5 shrink-0 text-muted-foreground" />
              <SelectValue placeholder="Any Time" />
            </span>
          </SelectTrigger>
          <SelectContent>
            {DATE_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} className="text-xs">
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filter.sort} onValueChange={(value) => onFilterChange("sort", value as ApplicationFilterState["sort"])}>
          <SelectTrigger className="h-9! w-full text-xs">
            <SelectValue placeholder="Newest First" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="NEWEST">Newest First</SelectItem>
            <SelectItem value="OLDEST">Oldest First</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
