// Copyright (c) 2024, s0up and the autobrr contributors.
// SPDX-License-Identifier: GPL-2.0-or-later

package cache

import (
	"context"
	"sync"
)

type Config struct {
	DataDir string
}

var (
	globalCache Store
	mu          sync.RWMutex
)

// Global returns the cache that InitCache started, or nil before the first
// InitCache call.
func Global() Store {
	mu.RLock()
	defer mu.RUnlock()
	return globalCache
}

func InitCache(ctx context.Context, cfg Config) (Store, error) {
	mu.Lock()
	defer mu.Unlock()
	if globalCache == nil {
		globalCache = NewMemoryStore(ctx, cfg.DataDir)
	}
	return globalCache, nil
}
