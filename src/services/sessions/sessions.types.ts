export interface GetSessionParams {
  sessionName?: string;
}

export interface ISession {
  name: string;
  status: SessionStatus;
  config: Config | null;
  me?: Me;
  assignedWorker?: string;
}

export type SessionStatus =
  | "STOPPED"
  | "STARTING"
  | "SCAN_QR_CODE"
  | "WORKING"
  | "FAILED";

export interface Config {
  metadata: Metadata;
  proxy?: unknown;
  debug: boolean;
  noweb: Noweb;
  webhooks: Webhook[];
}

export interface Webhook {
  url: string;
  events: string[];
  hmac?: unknown;
  retries?: unknown;
  customHeaders?: unknown;
}

export interface Noweb {
  store: Store;
}

export interface Store {
  enabled: boolean;
  fullSync: boolean;
}

export interface Metadata {
  "user.id": string;
  "user.email": string;
}

export interface Me {
  id: string;
  lid: string;
  pushName: string;
}
