"use client";

import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ALL = "__all__";

export type FiltersValue = {
  q: string;
  year: string;
  conference: string;
  speaker: string;
  tag: string;
};

export type FiltersOptions = {
  years: number[];
  conferences: string[];
  speakers: string[];
  tags: string[];
};

type FiltersPanelProps = {
  value: FiltersValue;
  options: FiltersOptions;
  isPending: boolean;
  isSearching: boolean;
  headerInfo: string;
  total: number;
  shown: number;
  page: number;
  totalPages: number;

  onChange: (patch: Partial<FiltersValue> & { page?: number }) => void;
  onReset: () => void;
};

export default function FiltersPanel({
  value,
  options,
  isPending,
  isSearching,
  headerInfo,
  total,
  shown,
  page,
  totalPages,
  onChange,
  onReset,
}: FiltersPanelProps) {
  const statusText = useMemo(() => {
    const parts = [isPending ? "Updating…" : "Ready"];
    if (isSearching) parts.push("Searching…");
    if (headerInfo) parts.push(headerInfo);
    return parts.join(" • ");
  }, [isPending, isSearching, headerInfo]);

  return (
    <Card>
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Filters</CardTitle>

          <Button variant="default" size="sm" onClick={onReset} disabled={isPending}>
            Reset Filters
          </Button>
        </div>

        <div className="text-xs text-muted-foreground">{statusText}</div>
      </CardHeader>

      <CardContent className="space-y-3">
        <Input
          value={value.q}
          onChange={(e) => onChange({ q: e.target.value })}
          placeholder="Search title, description, speaker, conference…"
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {/* Year */}
          <Select
            value={value.year || ALL}
            onValueChange={(v) => onChange({ year: v === ALL ? "" : v })}
          >
            <SelectGroup>
                <SelectLabel className="text-black">Year</SelectLabel>
              <SelectTrigger>
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All</SelectItem>
                {options.years.map((y) => (
                  <SelectItem key={y} value={String(y)}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </SelectGroup>
          </Select>

          {/* Conference */}
          <Select
            value={value.conference || ALL}
            onValueChange={(v) => onChange({ conference: v === ALL ? "" : v })}
          >
            <SelectGroup>

              <SelectLabel className="text-black">Conference</SelectLabel>
            <SelectTrigger>
              <SelectValue placeholder="Conference" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All</SelectItem>
              {options.conferences.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
              </SelectGroup>
          </Select>

          {/* Speaker */}
          <Select
            value={value.speaker || ALL}
            onValueChange={(v) => onChange({ speaker: v === ALL ? "" : v })}
          >
            <SelectGroup>

              <SelectLabel className="text-black">Speaker</SelectLabel>
            <SelectTrigger>
              <SelectValue placeholder="Speaker" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All</SelectItem>
              {options.speakers.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
              </SelectGroup>
          </Select>

          {/* Tag */}
          <Select
            value={value.tag || ALL}
            onValueChange={(v) => onChange({ tag: v === ALL ? "" : v })}
          >
            <SelectGroup>

              <SelectLabel className="text-black">Tag</SelectLabel>
            <SelectTrigger>
              <SelectValue placeholder="Tag" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All</SelectItem>
              {options.tags.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
              </SelectGroup>
          </Select>
        </div>

        <Separator />

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Showing <b>{shown}</b> of <b>{total}</b>
          </span>
          <span>
            Page <b>{page}</b> / <b>{totalPages}</b>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
