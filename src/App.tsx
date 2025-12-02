import { useEffect, useState } from "react";
import { useFetchSessions } from "./hooks/useFetchSessions";
import { Button } from "./components/ui/button";
import type { ISession } from "./services/sessions/sessions.types";
import { Spinner } from "./components/ui/spinner";

const App = () => {
    const [session, setSession] = useState<ISession | null>(null);
    const [qrURL, setQrURL] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const { getSession, getAuthQRCode, startSession, stopSession, logoutSession, restartSession } = useFetchSessions();

    const getDefaultSession = async () => {
        const session = await getSession();
        setSession(session?.data || null)
    }

    useEffect(() => {
        getDefaultSession();
    }, [])

    useEffect(() => {
        checkStatus();

        if (session?.status === "SCAN_QR_CODE") {
            handleAccessQrCode();
        } else {
            setQrURL(null);
        }
    }, [session?.status])

    const checkStatus = async () => {
        const current = await getSession();
        const status = current.data.status;

        if (status !== "STARTING" && status !== "SCAN_QR_CODE") return;

        const interval = setInterval(async () => {
            const current = await getSession();
            const newStatus = current.data.status;
            setSession(current.data)

            if (newStatus !== "STARTING" && newStatus !== "SCAN_QR_CODE") {
                clearInterval(interval);
            }
        }, 5000);
    };

    const handleStartSession = async () => {
        try {
            setLoading(true);
            await startSession();
            await getDefaultSession();
        } catch {
            return;
        } finally {
            setLoading(false);
        }
    }

    const handleStopSession = async () => {
        try {
            setLoading(true);
            await stopSession();
            await getDefaultSession();
        } catch {
            return;
        } finally {
            setLoading(false);
        }
    }

    const handleLogoutSession = async () => {
        try {
            setLoading(true);
            await logoutSession();
            await getDefaultSession();
        } catch {
            return;
        } finally {
            setLoading(false);
        }
    }

    const handleRestartSession = async () => {
        try {
            setLoading(true);
            await restartSession();
            await getDefaultSession();
        } catch {
            return;
        } finally {
            setLoading(false);
        }
    }

    const handleAccessQrCode = async () => {
        try {
            setLoading(true);
            const qr = await getAuthQRCode();

            setQrURL(URL.createObjectURL(qr.data))
        } catch {
            setQrURL(null);
            return;
        } finally {
            setLoading(false);
        }
    }

    const bgColorByStatus = {
        "STOPPED": "bg-gray-600",
        "STARTING": "bg-blue-600",
        "SCAN_QR_CODE": "bg-yellow-600",
        "WORKING": "bg-green-600",
        "FAILED": "bg-red-600",
    }

    const labelByStatus = {
        "STOPPED": "Parado",
        "STARTING": "Iniciando",
        "SCAN_QR_CODE": "Escanear QR Code",
        "WORKING": "Rodando",
        "FAILED": "Falha",
    }

    return (
        <main className="p-4">
            <h1 className="font-bold text-2xl">Dashboard</h1>

            <div>
                <div className={`w-full h-[150px] ${bgColorByStatus[session?.status || "STOPPED"]} rounded-2xl text-white p-5 my-5`}>
                    <p className="font-bold block">Status: </p>
                    <div className="font-bold text-2xl flex gap-2 items-center">{labelByStatus[session?.status || "STOPPED"]} {loading || session?.status === "STARTING" ? <Spinner /> : null}</div>
                </div>

                <div className="flex gap-2">
                    <Button onClick={handleStartSession}>Iniciar</Button>
                    <Button onClick={handleStopSession}>Parar</Button>
                    <Button onClick={handleLogoutSession}>Desconectar</Button>
                    <Button onClick={handleRestartSession}>Reiniciar</Button>
                </div>
            </div>

            {qrURL ? <img src={qrURL} className="w-full" /> : null}

        </main>
    )
}

export default App;