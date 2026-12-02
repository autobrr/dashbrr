// Copyright (c) 2024, s0up and the autobrr contributors.
// SPDX-License-Identifier: GPL-2.0-or-later

package types

type FindUserParams struct {
	ID       int64
	Username string
	Email    string
}

type FindServiceParams struct {
	InstanceID     string
	InstancePrefix string
	URL            string
	AccessURL      string
}
