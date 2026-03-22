import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { fetchJsonOrText, toErrorMessage } from "../utils/http";

const CHAT_URL = "/api/chat/";

const INIT_MESSAGE =  "Säg hej och säg att du kan hjälpa till med den aktuella matteuppgiften om jag kör fast.";

function normalizeReplyData(data) {
    if (!data || typeof data !== "object") return { reply: "", response_id: "" };
    return {
        reply: typeof data.reply === "string" ? data.reply : "",
        response_id: typeof data.response_id === "string" ? data.response_id : "",
    };
}

export function useChatbot({ topic, chatOpen, current_task } = {}) {
    const [chatMessages, setChatMessages] = useState([]);
    const [chatLoading, setChatLoading] = useState(false);
    const [chatError, setChatError] = useState("");

    const didInitRef = useRef(false);
    const responseIdRef = useRef("");
    const abortRef = useRef(null);
    const previousTaskRef = useRef("");

    const hasAccessToken = !!localStorage.getItem("access");
    const canChat = hasAccessToken;

    const normalizedTask = useMemo(() => {
        return typeof current_task === "string" ? current_task.trim() : "";
    }, [current_task]);

    const resetChat = useCallback(() => {
        abortRef.current?.abort?.();
        abortRef.current = null;

        didInitRef.current = false;
        responseIdRef.current = "";

        setChatMessages([]);
        setChatError("");
        setChatLoading(false);
    }, []);

    const request = useCallback(
        async (nextMessage) => {
            if (!canChat) return;

            const msg = typeof nextMessage === "string" ? nextMessage.trim() : "";
            if (!msg) return;

            abortRef.current?.abort?.();
            const ac = new AbortController();
            abortRef.current = ac;

            setChatLoading(true);
            setChatError("");

            try {
                const { res, data } = await fetchJsonOrText(CHAT_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify({
                        message: msg,
                        response_id: responseIdRef.current || "",
                        current_task: normalizedTask,
                        language: "swedish",
                    }),
                    signal: ac.signal,
                });

                if (!res.ok) {
                    setChatError(
                        toErrorMessage({
                            res,
                            data,
                            fallback: "Chatten misslyckades",
                        })
                    );
                    return;
                }

                const replyData = normalizeReplyData(data);

                if (replyData.response_id) {
                    responseIdRef.current = replyData.response_id;
                }

                if (replyData.reply && replyData.reply.trim()) {
                    setChatMessages((prev) => [
                        ...prev,
                        { from: "ai", text: replyData.reply },
                    ]);
                }
            } catch (e) {
                if (e?.name === "AbortError") return;
                setChatError("Nätverksfel: kunde inte nå servern");
            } finally {
                if (abortRef.current === ac) {
                    setChatLoading(false);
                    abortRef.current = null;
                }
            }
        },
        [canChat, normalizedTask]
    );

    useEffect(() => {
        resetChat();
        previousTaskRef.current = normalizedTask;
    }, [resetChat, topic]);

    useEffect(() => {
        const prevTask = previousTaskRef.current;

        if (prevTask !== normalizedTask) {
            resetChat();
            previousTaskRef.current = normalizedTask;
        }
    }, [normalizedTask, resetChat]);

    useEffect(() => {
        if (!chatOpen || !canChat) return;
        if (!normalizedTask) return;
        if (didInitRef.current) return;

        didInitRef.current = true;
        request(INIT_MESSAGE);
    }, [chatOpen, canChat, normalizedTask, request]);

    const sendMessage = useCallback(
        (text) => {
            const trimmed = (text ?? "").trim();
            if (!trimmed) return;

            setChatMessages((prev) => [...prev, { from: "me", text: trimmed }]);
            request(trimmed);
        },
        [request]
    );

    return useMemo(
        () => ({
            chatMessages,
            chatLoading,
            chatError,
            sendMessage,
            resetChat,
        }),
        [chatMessages, chatLoading, chatError, sendMessage, resetChat]
    );
}