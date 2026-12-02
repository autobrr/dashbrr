/*
 * Copyright (c) 2024, s0up and the autobrr contributors.
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

import type { CatalogServiceType } from "./serviceTypes.gen";

export type ServiceStatus = "online" | "offline" | "warning" | "error" | "loading" | "pending" | "unknown";

export type ServiceType = CatalogServiceType | "other";

export interface ServiceHealth {
  status: ServiceStatus;
  message: string;
  serviceId: string;
  eventType?: "health" | "internal";
  lastChecked?: Date;
  responseTime?: number;
  version?: string;
  updateAvailable?: boolean;
  stats?: ServiceStats;
  details?: ServiceDetails;
}

// Base Service interface
export interface Service {
  id: string;
  instanceId: string;
  name: string;
  displayName: string;
  type: ServiceType;
  status: ServiceStatus;
  url: string;
  accessUrl?: string;
  apiKey?: string;
  lastChecked?: Date;
  responseTime?: number;
  message?: string;
  updateAvailable?: boolean;
  version?: string;
  retryCount?: number;
  stats?: ServiceStats;
  details?: ServiceDetails;
  health?: ServiceHealth;
}

export type ServiceEdits = "all" | "apiKey" | "none";

export interface ServiceConfigInput {
  url: string;
  accessUrl?: string;
  apiKey?: string;
  displayName: string;
}

export interface ServiceConfig extends ServiceConfigInput {
  edits: ServiceEdits;
}

// Autobrr Types
export interface AutobrrStats {
  total_count: number;
  filtered_count: number;
  filter_rejected_count: number;
  push_approved_count: number;
  push_rejected_count: number;
  push_error_count: number;
}

export interface AutobrrIRC {
  name: string;
  healthy: boolean;
}

export interface AutobrrReleases {
  data: AutobrrRelease[];
  count: number;
}

export interface AutobrrRelease {
  id: number;
  filter_status: string;
  indexer: AutobrrIndexer;
  filter: string;
  protocol: string;
  type: string | number;
  info_url: string;
  download_url: string;
  name: string;
  size: number;
  title: string;
  category: string;
  season: number;
  episode: number;
  year: number;
  month: number;
  day: number;
  source: string;
  codec: string[];
  container: string;
  group: string;
  origin: string;
  action_status: AutobrrActionStatus[];
}

export interface AutobrrIndexer {
  id: number;
  name: string;
}

export interface AutobrrActionStatus {
  id: number;
  status: string;
  action: string;
  type: string;
  client: string;
  filter: string;
}

// Maintainerr Types
export interface MaintainerrCollection {
  id: number;
  title: string;
  deleteAfterDays: number;
  isActive: boolean;
  mediaCount: number;
}

// Plex Types
export interface PlexUser {
  id: string;
  title: string;
}

export interface PlexPlayer {
  address: string;
  device?: string;
  platform: string;
  product: string;
  state: string;
  title: string;
  version: string;
  local: boolean;
}

export interface PlexMediaStream {
  bitrate?: number;
  channels?: number;
  codec: string;
  id: string;
  selected: boolean;
  location: string;
}

export interface PlexMediaPart {
  container: string;
  duration: number;
  size: number;
  selected: boolean;
  streams?: PlexMediaStream[];
}

export interface PlexMedia {
  audioChannels: number;
  audioCodec: string;
  bitrate: number;
  container: string;
  duration: number;
  id: string;
  selected: boolean;
  parts?: PlexMediaPart[];
}

export interface PlexTranscodeSession {
  key: string;
  complete: boolean;
  progress: number;
  speed: number;
  size: number;
  videoDecision: "transcode" | "copy" | "direct play";
  audioDecision: "transcode" | "copy" | "direct play";
  protocol: string;
  container: string;
  audioCodec: string;
  width: number;
  height: number;
}

export interface PlexSession {
  duration: number;
  grandparentTitle?: string;
  guid: string;
  key: string;
  title: string;
  type: string;
  viewOffset: number;
  sessionKey: string;
  User?: PlexUser;
  Player?: PlexPlayer;
  Media?: PlexMedia[];
  Session?: {
    id: string;
    location: string;
  };
  TranscodeSession?: PlexTranscodeSession;
}

// Jellyfin Types. Emby uses the same types.
export interface JellyfinDetails {
  activeStreams: number;
  transcoding: number;
  paused: number;
}

export interface JellyfinSystemInfo {
  ServerName: string;
  Version: string;
  ProductName: string;
  Id: string;
}

export interface JellyfinNowPlayingItem {
  Name: string;
  SeriesName?: string;
  Type?: string;
  RunTimeTicks?: number;
  MediaStreams?: JellyfinMediaStream[];
}

export interface JellyfinMediaStream {
  Codec?: string;
  BitRate?: number;
  Channels?: number;
  Index?: number;
  Width?: number;
  Height?: number;
}

export interface JellyfinPlayerState {
  PositionTicks?: number;
  IsPaused?: boolean;
  PlayMethod?: string;
  AudioStreamIndex?: number;
}

export interface JellyfinTranscodingInfo {
  AudioCodec?: string;
  VideoCodec?: string;
  Bitrate?: number;
  Width?: number;
  Height?: number;
  AudioChannels?: number;
}

export interface JellyfinSession {
  Id: string;
  UserName?: string;
  Client?: string;
  DeviceName?: string;
  DeviceType?: string;
  IsActive?: boolean;
  PlayState?: JellyfinPlayerState;
  NowPlayingItem?: JellyfinNowPlayingItem;
  TranscodingInfo?: JellyfinTranscodingInfo;
}

export interface JellyfinSummary {
  system: JellyfinSystemInfo;
  sessions: JellyfinSession[];
}

// Uptime Kuma Types
export interface UptimeKumaMonitor {
  id: string;
  name: string;
  type?: string;
  url?: string;
  status: "up" | "down" | "pending" | "maintenance" | "unknown";
  responseTimeMs?: number;
}

export interface UptimeKumaSummary {
  monitors: UptimeKumaMonitor[];
}

// Overseerr Types
export interface OverseerrMediaRequest {
  id: number;
  status: number;
  createdAt: string;
  updatedAt: string;
  media: {
    id: number;
    mediaType: string;
    tmdbId?: number;
    tvdbId?: number;
    status: number;
    requests: string[];
    createdAt: string;
    updatedAt: string;
    serviceUrl?: string;
    title?: string;
  };
  requestedBy: {
    id: number;
    email: string;
    username: string;
    plexToken: string;
    plexUsername: string;
    userType: number;
    permissions: number;
    avatar: string;
    createdAt: string;
    updatedAt: string;
    requestCount: number;
  };
  modifiedBy: {
    id: number;
    email: string;
    username: string;
    plexToken: string;
    plexUsername: string;
    userType: number;
    permissions: number;
    avatar: string;
    createdAt: string;
    updatedAt: string;
    requestCount: number;
  };
  is4k: boolean;
  serverId: number;
  profileId: number;
  rootFolder: string;
}

export interface OverseerrStats {
  pendingCount: number;
  requests: OverseerrMediaRequest[];
  version?: string;
  status?: number;
  updateAvailable?: boolean;
}

// *arr queue types (Sonarr, Radarr, Lidarr, Readarr, Whisparr)
export interface ArrQueueItem {
  id: number;
  title: string;
  status: string;
  size: number;
  sizeleft: number;
  timeleft: string;
  protocol: string; // "usenet" or "torrent"
  indexer: string;
  downloadClient: string;
  customFormatScore: number;
  trackedDownloadState: string;
  statusMessages: { title: string; messages: string[] }[] | null;
  errorMessage: string;
}

// totalRecords counts the full queue; records holds the first page only.
export interface ArrQueue {
  totalRecords: number;
  records: ArrQueueItem[];
}

// Bazarr Types
export interface BazarrBadges {
  episodes: number;
  movies: number;
  providers: number;
  status: number;
  sonarr_signalr: string;
  radarr_signalr: string;
  announcements: number;
}

export interface BazarrProviderStatus {
  name: string;
  status: string;
  retry: string;
}

export interface BazarrHealthIssue {
  object: string;
  issue: string;
}

export interface BazarrSummary {
  badges: BazarrBadges;
  providers: BazarrProviderStatus[];
  healthIssues: BazarrHealthIssue[];
}

// Prowlarr Types
export interface ProwlarrIndexer {
  id: number;
  name: string;
  label: string;
  enable: boolean;
  priority: number;
  averageResponseTime: number;
  numberOfGrabs: number;
}

export interface ProwlarrStats {
  grabCount: number;
  failCount: number;
  indexerCount: number;
  numberOfGrabs: number;
}

export interface ProwlarrIndexerStats {
  id: number;
  averageResponseTime: number;
  numberOfGrabs: number;
}

export interface TraefikSection {
  total: number;
  warnings: number;
  errors: number;
}

export interface TraefikSchemeOverview {
  services?: TraefikSection;
}

export interface TraefikFeatures {
  tracing: string;
  metrics: string;
  accessLog: boolean;
}

export interface TraefikOverview {
  http: TraefikSchemeOverview;
  tcp: TraefikSchemeOverview;
  providers?: string[];
}

export interface TraefikRouter {
  name: string;
  provider: string;
  status: string;
  rule: string;
  service: string;
  using?: string[];
}

export interface TraefikSummary {
  overview: TraefikOverview;
  issueRouters: TraefikRouter[];
  certificates?: TraefikCertificateSummary;
}

export interface TraefikCertificate {
  commonName?: string;
  serial?: string;
  sans?: string[];
  notAfter: string;
  notAfterUnix: number;
  expiresInSeconds: number;
  status: "valid" | "expiring" | "expired";
}

export interface TraefikCertificateSummary {
  total: number;
  expired: number;
  certificates?: TraefikCertificate[];
}

export interface SabnzbdQueueSlot {
  nzo_id: string;
  filename: string;
  status: string;
  size: string;
  sizeleft: string;
  percentage: string;
  timeleft: string;
  priority: string;
}

export interface SabnzbdQueue {
  version: string;
  status: string;
  paused: boolean;
  speed: string;
  kbpersec: string;
  timeleft: string;
  sizeleft: string;
  size: string;
  mbleft: string;
  mb: string;
  noofslots: string;
  noofslots_total: string;
  diskspace1: string;
  diskspace2: string;
  diskspacetotal1: string;
  diskspacetotal2: string;
  diskspace1_norm: string;
  diskspace2_norm: string;
  have_warnings: string;
  speedlimit_abs: string;
  slots: SabnzbdQueueSlot[];
}

export interface SabnzbdHistorySlot {
  nzo_id: string;
  name: string;
  status: string;
  fail_message: string;
  category: string;
  size: string;
}

export interface SabnzbdSummary {
  queue: SabnzbdQueue;
  failedCount: number;
  recentFailures: SabnzbdHistorySlot[];
}

export interface NzbgetStatus {
  RemainingSizeLo: number;
  RemainingSizeHi: number;
  RemainingSizeMB: number;
  DownloadRate: number;
  DownloadRateLo: number;
  DownloadRateHi: number;
  DownloadPaused: boolean;
  PostPaused: boolean;
  ScanPaused: boolean;
  ServerStandBy: boolean;
  QuotaReached: boolean;
  ServerTime: number;
  ResumeTime: number;
  FreeDiskSpaceLo: number;
  FreeDiskSpaceHi: number;
  FreeDiskSpaceMB: number;
  TotalDiskSpaceLo: number;
  TotalDiskSpaceHi: number;
  TotalDiskSpaceMB: number;
}

export interface NzbgetQueueItem {
  NZBID: number;
  NZBName: string;
  Category: string;
  Status: string;
  RemainingSizeLo: number;
  RemainingSizeHi: number;
  RemainingSizeMB: number;
  Health: number;
}

export interface NzbgetHistoryItem {
  NZBID: number;
  Name: string;
  NZBName: string;
  Category: string;
  Status: string;
}

export interface NzbgetSummary {
  status: NzbgetStatus;
  queue: NzbgetQueueItem[];
  failedCount: number;
  recentFailures: NzbgetHistoryItem[];
}

export interface TailscaleDevice {
  id: string;
  name: string;
  ipAddress: string;
  lastSeen: string;
  online: boolean;
  deviceType: string;
  clientVersion: string;
  updateAvailable: boolean;
  tags?: string[];
}

export interface NetBirdPeer {
  id: string;
  name: string;
  ip: string;
  online: boolean;
  lastSeen: string;
  os: string;
  version: string;
  updateAvailable: boolean;
  groups: string[];
  cityName: string;
  countryCode: string;
  loginExpired: boolean;
}

export interface QuiInstance {
  id: number;
  name: string;
  connected: boolean;
  isActive: boolean;
}

export interface QuiInstanceTransfer {
  instanceId: number;
  name: string;
  connected: boolean;
  active: boolean;
  downloaded: number;
  uploaded: number;
  downloadSpeed: number;
  uploadSpeed: number;
}

export interface QuiTransferSummary {
  downloadSpeed: number;
  uploadSpeed: number;
  downloaded: number;
  uploaded: number;
}

export interface QuiCrossSeedSettings {
  enabled: boolean;
}

export interface QuiCrossSeedRun {
  id: number;
  status: string;
  mode: string;
  message?: string;
  errorMessage?: string;
}

export interface QuiCrossSeedStatus {
  settings?: QuiCrossSeedSettings;
  running: boolean;
}

// Service Stats Union Type
export interface ServiceStats {
  autobrr?: {
    stats?: AutobrrStats;
    releases?: AutobrrReleases;
  };
  maintainerr?: {
    collections: MaintainerrCollection[];
  };
  plex?: {
    sessions: PlexSession[];
  };
  jellyfin?: {
    summary: JellyfinSummary;
  };
  // Emby uses the Jellyfin payload shape.
  emby?: {
    summary: JellyfinSummary;
  };
  uptimekuma?: {
    summary: UptimeKumaSummary;
  };
  overseerr?: OverseerrStats;
  sonarr?: {
    queue: ArrQueue;
  };
  radarr?: {
    queue: ArrQueue;
  };
  whisparr?: {
    queue: ArrQueue;
  };
  lidarr?: {
    queue: ArrQueue;
  };
  readarr?: {
    queue: ArrQueue;
  };
  bazarr?: {
    summary: BazarrSummary;
  };
  sabnzbd?: {
    summary: SabnzbdSummary;
  };
  nzbget?: {
    summary: NzbgetSummary;
  };
  prowlarr?: {
    stats: ProwlarrStats;
    indexers: ProwlarrIndexer[];
    prowlarrIndexerStats: {
      id: number;
      indexers: ProwlarrIndexerStats[];
    };
  };
  traefik?: {
    summary: TraefikSummary;
  };
  tailscale?: {
    devices: TailscaleDevice[];
  };
  netbird?: {
    peers?: NetBirdPeer[];
  };
  qui?: {
    instances?: QuiInstance[];
    transfers?: QuiInstanceTransfer[];
  };
}

// Service Details Union Type
export interface ServiceDetails {
  general?: Record<string, string | number | boolean>;
  autobrr?: {
    irc: AutobrrIRC[];
  };
  plex?: {
    activeStreams: number;
    transcoding: number;
  };
  jellyfin?: JellyfinDetails;
  emby?: JellyfinDetails;
  uptimekuma?: {
    total: number;
    up: number;
    down: number;
    pending: number;
    maintenance: number;
    issues: number;
  };
  overseerr?: {
    pendingCount?: number;
  };
  bazarr?: {
    providersWithIssues: number;
    healthIssues: number;
  };
  sabnzbd?: {
    queueCount: number;
    failedCount: number;
    warningsCount: number;
    status: string;
    speed: string;
  };
  nzbget?: {
    queueCount: number;
    failedCount: number;
    speedBps: number;
    remainingBytes: number;
    freeDiskBytes: number;
  };
  prowlarr?: {
    activeIndexers: number;
  };
  traefik?: {
    routerTotal: number;
    routerWarnings: number;
    routerErrors: number;
    serviceTotal: number;
    serviceWarnings: number;
    serviceErrors: number;
    middlewareTotal: number;
    middlewareWarnings: number;
    middlewareErrors: number;
    providers: number;
    issueRouters: number;
    metrics?: string;
    tracing?: string;
    accessLog?: boolean;
    certificateTotal?: number;
    certificateExpired?: number;
    certificateExpiringSoon?: number;
    certificateNextExpiry?: string;
    certificateNextExpiryInSeconds?: number;
  };
  tailscale?: {
    total: number;
    online: number;
  };
  netbird?: {
    total: number;
    online: number;
    updateAvailable?: boolean;
  };
  qui?: {
    summary?: QuiTransferSummary;
    crossSeed?: {
      enabled: boolean;
      running: boolean;
    };
  };
}
