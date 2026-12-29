"use client";

import React from "react";
import { SkeletonTheme } from "react-loading-skeleton";

export function SkeletonProvider({ children }: { children: React.ReactNode }) {
  return (
    <SkeletonTheme baseColor="#131a2c" highlightColor="#24304a" duration={1.4}>
      {children}
    </SkeletonTheme>
  );
}
