import * as sessionsService from "@/services/sessions";

export function useFetchSessions() {
  const getAllSessions = async () => {
    return await sessionsService.getAllSessions();
  };

  const getSession = async () => {
    return await sessionsService.getSession({
      sessionName: sessionsService.DEFAULT_SESSION,
    });
  };

  const getAuthQRCode = async () => {
    return await sessionsService.getQRCode({
      sessionName: sessionsService.DEFAULT_SESSION,
    });
  };

  const startSession = async () => {
    return await sessionsService.startSession({
      sessionName: sessionsService.DEFAULT_SESSION,
    });
  };

  const stopSession = async () => {
    return await sessionsService.stopSession({
      sessionName: sessionsService.DEFAULT_SESSION,
    });
  };

  const logoutSession = async () => {
    return await sessionsService.logoutSession({
      sessionName: sessionsService.DEFAULT_SESSION,
    });
  };

  const restartSession = async () => {
    return await sessionsService.restartSession({
      sessionName: sessionsService.DEFAULT_SESSION,
    });
  };

  return {
    getAllSessions,
    getSession,
    getAuthQRCode,
    startSession,
    stopSession,
    logoutSession,
    restartSession,
  };
}
