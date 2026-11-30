/*
 * Copyright (c) 2024, s0up and the autobrr contributors.
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

import type { Service } from "../types/service";
import type { CatalogServiceType } from "../types/serviceTypes.gen";

type ServiceTemplate = Omit<Service, "id" | "instanceId">;

const templates: { [T in CatalogServiceType]: ServiceTemplate & { type: T } } = {
  autobrr: {
    name: "Autobrr",
    displayName: "",
    type: "autobrr",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  radarr: {
    name: "Radarr",
    displayName: "",
    type: "radarr",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  sonarr: {
    name: "Sonarr",
    displayName: "",
    type: "sonarr",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  whisparr: {
    name: "Whisparr",
    displayName: "",
    type: "whisparr",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  lidarr: {
    name: "Lidarr",
    displayName: "",
    type: "lidarr",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  readarr: {
    name: "Readarr",
    displayName: "",
    type: "readarr",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  bazarr: {
    name: "Bazarr",
    displayName: "",
    type: "bazarr",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  sabnzbd: {
    name: "SABnzbd",
    displayName: "",
    type: "sabnzbd",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  nzbget: {
    name: "NZBGet",
    displayName: "",
    type: "nzbget",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  prowlarr: {
    name: "Prowlarr",
    displayName: "",
    type: "prowlarr",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  traefik: {
    name: "Traefik",
    displayName: "",
    type: "traefik",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  overseerr: {
    name: "Overseerr",
    displayName: "",
    type: "overseerr",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  plex: {
    name: "Plex",
    displayName: "",
    type: "plex",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  jellyfin: {
    name: "Jellyfin",
    displayName: "",
    type: "jellyfin",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  emby: {
    name: "Emby",
    displayName: "",
    type: "emby",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  uptimekuma: {
    name: "Uptime Kuma",
    displayName: "",
    type: "uptimekuma",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  tailscale: {
    name: "Tailscale",
    displayName: "",
    type: "tailscale",
    status: "offline",
    url: "",
  },
  netbird: {
    name: "NetBird",
    displayName: "",
    type: "netbird",
    status: "offline",
    url: "",
  },
  maintainerr: {
    name: "Maintainerr",
    displayName: "",
    type: "maintainerr",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  qui: {
    name: "Qui",
    displayName: "",
    type: "qui",
    status: "offline",
    url: "",
    accessUrl: "",
  },
  general: {
    name: "General Service",
    displayName: "",
    type: "general",
    status: "offline",
    url: "",
    accessUrl: "",
    apiKey: undefined,
  },
};

export const serviceTemplates: ServiceTemplate[] = Object.values(templates);

export default serviceTemplates;
