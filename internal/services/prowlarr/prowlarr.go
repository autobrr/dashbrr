// Copyright (c) 2024, s0up and the autobrr contributors.
// SPDX-License-Identifier: GPL-2.0-or-later

package prowlarr

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/url"
	"time"

	"github.com/autobrr/dashbrr/internal/models"
	"github.com/autobrr/dashbrr/internal/services/arr"
	"github.com/autobrr/dashbrr/internal/services/core"
	"github.com/autobrr/dashbrr/internal/types"
)

const (
	// Dashboard default window for indexer stats.
	prowlarrIndexerStatsWindow = 30 * 24 * time.Hour
)

type ProwlarrService struct {
	core.ServiceCore
}

func NewProwlarrService() models.ServiceHealthChecker {
	service := &ProwlarrService{}
	service.Type = "prowlarr"
	service.DisplayName = "Prowlarr"
	service.Description = "Monitor and manage your Prowlarr instance"
	service.DefaultURL = "http://localhost:9696"
	service.HealthEndpoint = "/api/v1/health"
	service.SetTimeout(core.DefaultTimeout)
	return service
}

// GetSystemStatus fetches the system status from Prowlarr
func (s *ProwlarrService) GetSystemStatus(ctx context.Context, url, apiKey string) (string, error) {
	return arr.GetArrSystemStatusWithVersion(ctx, "prowlarr", "v1", url, apiKey, s.GetVersionFromCache, s.CacheVersion)
}

// CheckForUpdates checks if there are any updates available for Prowlarr.
func (s *ProwlarrService) CheckForUpdates(ctx context.Context, url, apiKey string) (bool, error) {
	return arr.CheckArrForUpdatesWithVersion(ctx, "prowlarr", "v1", url, apiKey)
}

// GetIndexers fetches indexer configuration and stats baseline from Prowlarr.
func (s *ProwlarrService) GetIndexers(ctx context.Context, baseURL, apiKey string) ([]types.ProwlarrIndexer, error) {
	if baseURL == "" {
		return nil, &core.ServiceError{Service: "prowlarr", Op: "get_indexers", Err: errors.New("URL is required")}
	}

	indexersURL, err := core.RequestURL(baseURL, "/api/v1/indexer")
	if err != nil {
		return nil, &core.ServiceError{Service: "prowlarr", Op: "get_indexers", Err: err}
	}
	resp, err := arr.MakeArrRequest(ctx, http.MethodGet, indexersURL, apiKey, nil)
	if err != nil {
		return nil, &core.ServiceError{
			Service: "prowlarr",
			Op:      "get_indexers",
			Err:     fmt.Errorf("failed to make request: %w", err),
		}
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, &core.ServiceError{Service: "prowlarr", Op: "get_indexers", HTTPCode: resp.StatusCode}
	}

	var indexers []types.ProwlarrIndexer
	if err := json.NewDecoder(resp.Body).Decode(&indexers); err != nil {
		return nil, &core.ServiceError{
			Service: "prowlarr",
			Op:      "get_indexers",
			Err:     fmt.Errorf("failed to parse response: %w", err),
		}
	}
	if indexers == nil {
		indexers = []types.ProwlarrIndexer{}
	}

	return indexers, nil
}

// GetIndexerStats fetches indexer statistics from Prowlarr
func (s *ProwlarrService) GetIndexerStats(ctx context.Context, baseURL, apiKey string) (*types.ProwlarrIndexerStatsResponse, error) {
	if baseURL == "" {
		return nil, &core.ServiceError{Service: "prowlarr", Op: "get_indexer_stats", Err: errors.New("URL is required")}
	}

	statsURL, err := buildIndexerStatsURL(baseURL, time.Now())
	if err != nil {
		return nil, &core.ServiceError{Service: "prowlarr", Op: "get_indexer_stats", Err: err}
	}

	resp, err := arr.MakeArrRequest(ctx, http.MethodGet, statsURL, apiKey, nil)
	if err != nil {
		return nil, &core.ServiceError{Service: "prowlarr", Op: "get_indexer_stats", Err: fmt.Errorf("failed to make request: %w", err)}
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, &core.ServiceError{Service: "prowlarr", Op: "get_indexer_stats", HTTPCode: resp.StatusCode}
	}

	body, err := s.ReadBody(resp)
	if err != nil {
		return nil, &core.ServiceError{Service: "prowlarr", Op: "get_indexer_stats", Err: fmt.Errorf("failed to read response: %w", err)}
	}

	var stats types.ProwlarrIndexerStatsResponse
	if err := json.Unmarshal(body, &stats); err != nil {
		return nil, &core.ServiceError{Service: "prowlarr", Op: "get_indexer_stats", Err: fmt.Errorf("failed to parse response: %w", err)}
	}

	return &stats, nil
}

func buildIndexerStatsURL(baseURL string, now time.Time) (string, error) {
	endDate := now.UTC()
	startDate := endDate.Add(-prowlarrIndexerStatsWindow)

	query := url.Values{}
	query.Set("startDate", startDate.Format(time.RFC3339))
	query.Set("endDate", endDate.Format(time.RFC3339))

	return core.RequestURLQuery(baseURL, query, "/api/v1/indexerstats")
}

// GetQueue gets the current queue status
func (s *ProwlarrService) GetQueue(_ context.Context, _ string, _ string) (any, error) {
	// Prowlarr doesn't have a queue system
	return nil, nil
}

func (s *ProwlarrService) GetHealthEndpoint(baseURL string) (string, error) {
	return core.RequestURL(baseURL, "/api/v1/health")
}

func (s *ProwlarrService) CheckHealth(ctx context.Context, url, apiKey string) (models.ServiceHealth, int) {
	return arr.ArrHealthCheck(ctx, &s.ServiceCore, url, apiKey, s)
}
