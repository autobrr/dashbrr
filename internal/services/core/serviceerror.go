package core

import (
	"fmt"
	"net/http"
)

type ServiceError struct {
	Service  string
	Op       string
	Err      error
	HTTPCode int
}

func (e *ServiceError) Error() string {
	if e.HTTPCode > 0 {
		return fmt.Sprintf("%s %s: server returned %s (%d)", e.Service, e.Op, http.StatusText(e.HTTPCode), e.HTTPCode)
	}
	if e.Err != nil {
		return fmt.Sprintf("%s %s: %v", e.Service, e.Op, e.Err)
	}
	return fmt.Sprintf("%s %s", e.Service, e.Op)
}

func (e *ServiceError) Unwrap() error {
	return e.Err
}
