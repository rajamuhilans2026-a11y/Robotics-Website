"use client";

import { AlertCircle, Inbox, RefreshCw } from "lucide-react";
import { Button } from "./Button";

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export function ApiErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-xl border border-rc-accent/50 bg-rc-accent/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          className="mt-0.5 size-5 shrink-0 text-rc-accent"
          aria-hidden="true"
        />
        <p className="text-sm text-rc-text">{message}</p>
      </div>
      {onRetry && (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onRetry}
          className="shrink-0"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          <span>Retry</span>
        </Button>
      )}
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function ApiEmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-rc-line bg-rc-surface/50 px-6 py-10">
      <Inbox className="size-6 text-rc-accent" aria-hidden="true" />
      <h3 className="text-lg font-bold text-rc-ink">{title}</h3>
      <p className="max-w-[40em] text-sm text-rc-muted">{description}</p>
      {actionLabel && onAction && (
        <Button type="button" variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function CardGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      aria-label="Loading content"
      role="status"
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="h-52 animate-pulse rounded-[18px] border border-[#bfc7ce29] bg-rc-surface"
        />
      ))}
    </div>
  );
}

export function TimelineSkeleton() {
  return (
    <div aria-label="Loading timeline" role="status" className="space-y-8 py-6">
      {Array.from({ length: 2 }).map((_, idx) => (
        <div key={idx} className="space-y-3 border-b border-rc-line pb-8">
          <div className="h-4 w-32 animate-pulse rounded bg-rc-surface" />
          <div className="h-7 w-2/3 animate-pulse rounded bg-rc-surface" />
          <div className="h-4 w-full animate-pulse rounded bg-rc-surface" />
        </div>
      ))}
    </div>
  );
}
