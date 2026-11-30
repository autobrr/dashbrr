/*
 * Copyright (c) 2024, s0up and the autobrr contributors.
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

// basePath gives the base path that the server wrote into <base href>, with no
// trailing slash: "" at the root, or "/dashbrr". Use it only where a URL must
// be absolute. Relative URLs resolve against <base> without help.
export function basePath(): string {
  return new URL(document.baseURI).pathname.replace(/\/$/, "");
}

export const formatBytes = (value: number): string => {
  if (!Number.isFinite(value) || value <= 0) return "0 B";
  const units = ["B", "KiB", "MiB", "GiB", "TiB"];
  let current = value;
  let unit = 0;
  while (current >= 1024 && unit < units.length - 1) {
    current /= 1024;
    unit++;
  }
  return `${current.toFixed(current >= 100 ? 0 : 1)} ${units[unit]}`;
};

export const formatSpeed = (value: number): string => `${formatBytes(value)}/s`;
