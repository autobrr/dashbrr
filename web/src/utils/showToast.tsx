/*
 * Copyright (c) 2026, s0up and the autobrr contributors.
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

import { toast } from "react-hot-toast";
import Toast from "../components/Toast";

export const showToast = (type: "error" | "success" | "warning" | "info", body?: string) =>
  toast.custom((t) => <Toast type={type} body={body} t={t} />);
