import { useEffect, useMemo, useState, useCallback } from "react";

const CORRECT_MESSAGES = [
    "Redo för nästa?",
    "Bra jobbat – fortsätt så!",
    "GBra jobbat! Vi provar en till.",
    "Perfekt! Vill du ha en ny utmaning?",
    "WOW! Du lyckades!",
    "Grymt – vidare till nästa problem!",
    "Korrekt! Behåll momentum.",
    "Bra tänkt!",
    "Bra lösning – nästa?",
    "Bra jobbat! Nu fortsätter vi.",
];

const WRONG_MESSAGES = [
    "Du är nära – prova en annan metod.",
    "Inte riktigt – kolla din beräkning.",
    "Nästan framme – försök igen.",
    "Ge det en chans till.",
    "Hmm, något är fel – kontrollera dina steg igen.",
    "Ta en titt till och försök igen.",
    "Inte den här gången – fortsätt så!",
    "Försök att dela upp problemet i steg.",
    "Du är på väg dit – försök en gång till.",
    "Så nära! Justera ditt resonemang.",
];

function randomMessage(list) {
    return list[Math.floor(Math.random() * list.length)];
}

export function useResultModal(evalResult) {
    const [resultOpen, setResultOpen] = useState(false);
    const [wrongTries, setWrongTries] = useState(0);

    useEffect(() => {
        if (!evalResult) return;

        setResultOpen(true);

        if (!evalResult.correct) {
            setWrongTries((prev) => prev + 1);
        }
    }, [evalResult]);

    const resetWrongTries = useCallback(() => {
        setWrongTries(0);
    }, []);

    const modalView = useMemo(() => {
        if (!evalResult) return null;

        const correct = !!evalResult.correct;
        const raw = (evalResult.response ?? "").trim();

        return {
            correct,
            icon: correct ? "🎉" : "🧠",
            headline: correct ? "Korrekt!" : "Försök igen!",
            sub: correct
                ? randomMessage(CORRECT_MESSAGES)
                : randomMessage(WRONG_MESSAGES),
            body:
                raw.length > 0
                    ? raw
                    : correct
                        ? "Du har det nu!"
                        : "Låt oss göra ett nytt försök.",
            toneClass: correct ? "resultModal--good" : "resultModal--bad",
        };
    }, [evalResult]);

    return {
        resultOpen,
        setResultOpen,
        wrongTries,
        resetWrongTries,
        modalView,
    };
}