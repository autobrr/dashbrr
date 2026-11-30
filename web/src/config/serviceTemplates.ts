/*
 * Copyright (c) 2024, s0up and the autobrr contributors.
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

import type { Service } from "../types/service";
import type { CatalogServiceType } from "../types/serviceTypes.gen";
import { isMeshNetworkType } from "../utils/meshNetwork";

type ServiceTemplate = Omit<Service, "id" | "instanceId">;

const templateNames: Record<CatalogServiceType, string> = {
  autobrr: "Autobrr",
  radarr: "Radarr",
  sonarr: "Sonarr",
  whisparr: "Whisparr",
  lidarr: "Lidarr",
  readarr: "Readarr",
  bazarr: "Bazarr",
  sabnzbd: "SABnzbd",
  nzbget: "NZBGet",
  prowlarr: "Prowlarr",
  traefik: "Traefik",
  overseerr: "Overseerr",
  plex: "Plex",
  jellyfin: "Jellyfin",
  emby: "Emby",
  uptimekuma: "Uptime Kuma",
  tailscale: "Tailscale",
  netbird: "NetBird",
  maintainerr: "Maintainerr",
  qui: "Qui",
  general: "General Service",
};

export const serviceTemplates: ServiceTemplate[] = (
  Object.entries(templateNames) as [CatalogServiceType, string][]
).map(([type, name]) => ({
  name,
  displayName: "",
  type,
  status: "offline",
  url: "",
  ...(isMeshNetworkType(type) ? {} : { accessUrl: "" }),
}));
