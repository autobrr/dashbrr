package arr

import (
	"context"

	"github.com/autobrr/dashbrr/internal/models"
	"github.com/autobrr/dashbrr/internal/services/core"
)

type Service struct {
	core.ServiceCore
	app App
}

func NewService(app App) func() models.ServiceHealthChecker {
	return func() models.ServiceHealthChecker {
		service := &Service{app: app}
		service.Type = app.Name
		service.DisplayName = app.DisplayName
		return service
	}
}

func (s *Service) GetHealthEndpoint(baseURL string) (string, error) {
	return core.RequestURL(baseURL, "api", s.app.APIVersion, "health")
}

func (s *Service) GetSystemStatus(ctx context.Context, url, apiKey string) (string, error) {
	return GetArrSystemStatusWithVersion(ctx, s.app.Name, s.app.APIVersion, url, apiKey, s.GetVersionFromCache, s.CacheVersion)
}

func (s *Service) CheckForUpdates(ctx context.Context, url, apiKey string) (bool, error) {
	return CheckArrForUpdatesWithVersion(ctx, s.app.Name, s.app.APIVersion, url, apiKey)
}

func (s *Service) CheckHealth(ctx context.Context, url, apiKey string) (models.ServiceHealth, int) {
	return ArrHealthCheck(ctx, &s.ServiceCore, url, apiKey, s)
}
