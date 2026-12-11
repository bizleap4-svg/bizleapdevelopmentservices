'use client';

import React from 'react';
import Link from 'next/link';
import { trackEvent, AnalyticsEventName, AnalyticsParams } from '@/lib/analytics';

interface TrackedAnchorProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: AnalyticsEventName;
  eventParams?: AnalyticsParams;
}

export function TrackedAnchor({
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}: TrackedAnchorProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}

interface TrackedLinkProps extends React.ComponentProps<typeof Link> {
  eventName: AnalyticsEventName;
  eventParams?: AnalyticsParams;
}

export function TrackedLink({
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </Link>
  );
}
