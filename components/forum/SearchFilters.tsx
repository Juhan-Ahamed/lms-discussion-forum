"use client";

import { Search, Filter, SortAsc } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface SearchFiltersProps {
  query: string;
  onQueryChange: (query: string) => void;
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
  status: string;
  onStatusChange: (status: string) => void;
  sort: string;
  onSortChange: (sort: string) => void;
  availableTags: string[];
}

const statusOptions = [
  { value: "all", label: "All Threads" },
  { value: "pinned", label: "Pinned" },
  { value: "answered", label: "Answered" },
  { value: "unanswered", label: "Unanswered" },
];

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "active", label: "Most Active" },
  { value: "top", label: "Top Voted" },
];

export function SearchFilters({
  query,
  onQueryChange,
  selectedTags,
  onTagToggle,
  status,
  onStatusChange,
  sort,
  onSortChange,
  availableTags,
}: SearchFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="text-muted-foreground absolute top-3 left-3 h-4 w-4" />
        <Input
          placeholder="Search threads..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap gap-4">
        {/* Status Filter */}
        {/*<div className="flex flex-wrap gap-2">*/}
        {/*  {statusOptions.map((option) => (*/}
        {/*    <Button*/}
        {/*      key={option.value}*/}
        {/*      variant={status === option.value ? "default" : "outline"}*/}
        {/*      size="sm"*/}
        {/*      onClick={() => onStatusChange(option.value)}*/}
        {/*    >*/}
        {/*      <Filter className="mr-2 h-3 w-3" />*/}
        {/*      {option.label}*/}
        {/*    </Button>*/}
        {/*  ))}*/}
        {/*</div>*/}

        <div className="min-w-[150px]">
          <Select value={status} onValueChange={onStatusChange}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort Options */}
        {/*<div className="flex flex-wrap gap-2">*/}
        {/*  {sortOptions.map((option) => (*/}
        {/*    <Button*/}
        {/*      key={option.value}*/}
        {/*      variant={sort === option.value ? "secondary" : "ghost"}*/}
        {/*      size="sm"*/}
        {/*      onClick={() => onSortChange(option.value)}*/}
        {/*    >*/}
        {/*      <SortAsc className="mr-2 h-3 w-3" />*/}
        {/*      {option.label}*/}
        {/*    </Button>*/}
        {/*  ))}*/}
        {/*</div>*/}
        <div className="min-w-[150px]">
          <Select value={sort} onValueChange={onSortChange}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tags */}
      {availableTags.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Filter by Tags</h4>
          <div className="flex flex-wrap gap-2">
            {availableTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTags.includes(tag) ? "default" : "outline"}
                className={cn(
                  "hover:bg-primary/80 cursor-pointer hover:text-white",
                  selectedTags.includes(tag) &&
                    "bg-primary text-primary-foreground",
                )}
                onClick={() => onTagToggle(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Active Filters */}
      {(selectedTags.length > 0 || status !== "all" || query) && (
        <div className="flex flex-wrap gap-2 border-t pt-2">
          <span className="text-muted-foreground text-sm">Active filters:</span>
          {query && (
            <Badge variant="secondary">Search: `&quot;{query}`&quot;</Badge>
          )}
          {status !== "all" && (
            <Badge variant="secondary">
              Status: {statusOptions.find((opt) => opt.value === status)?.label}
            </Badge>
          )}
          {selectedTags.map((tag) => (
            <Badge key={tag} variant="secondary">
              Tag: {tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
