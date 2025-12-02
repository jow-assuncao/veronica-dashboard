import { client } from "../client";
import type { GetSessionParams, ISession } from "./sessions.types";

export const getAllSessions = async () => {
  return await client.get<ISession[]>("/api/sessions?all=true");
};

export const getSession = async ({ sessionName }: GetSessionParams) => {
  return await client.get<ISession>(`/api/sessions/${sessionName}`);
};

export const getQRCode = async ({ sessionName }: GetSessionParams) => {
  return await client.get<Blob>(`/api/${sessionName}/auth/qr`, {
    responseType: "blob",
  });
};

export const startSession = async ({ sessionName }: GetSessionParams) => {
  return await client.post(`/api/sessions/${sessionName}/start`);
};

export const stopSession = async ({ sessionName }: GetSessionParams) => {
  return await client.post(`/api/sessions/${sessionName}/stop`);
};

export const logoutSession = async ({ sessionName }: GetSessionParams) => {
  return await client.post(`/api/sessions/${sessionName}/logout`);
};

export const restartSession = async ({ sessionName }: GetSessionParams) => {
  return await client.post(`/api/sessions/${sessionName}/restart`);
};
