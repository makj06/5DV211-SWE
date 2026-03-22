import React from "react";

export default function MilestoneModal({
                                           open,
                                           topicLabel,
                                           onContinue,
                                           onDashboard,
                                       }) {
    if (!open) return null;

    return (
        <div
            className="resultOverlay"
            role="dialog"
            aria-modal="true"
            aria-label="Topic mastery reached"
        >
            <div
                className="resultModal resultModal--good"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="resultTop">
                    <div className="resultIcon" aria-hidden="true">
                        🏆
                    </div>

                    <div className="resultTopText">
                        <div className="resultTitle">Högsta kunskapsnivå uppnådd!</div>
                        <div className="resultSub">
                            Du har nått den högsta kunskapsnivån i {topicLabel}.
                        </div>
                    </div>
                </div>

                <div className="resultBody">
                    <p className="resultMessage">
                        Bra jobbat. Du har just avslutat det här ämnet på högsta kunskapsnivå.
                    </p>
                </div>

                <div className="resultActions">
                    <button className="btnPrimary" onClick={onContinue} type="button">
                        Fortsätta
                    </button>

                    <button className="btnGhost" onClick={onDashboard} type="button">
                        Tillbaka till startsida
                    </button>
                </div>
            </div>
        </div>
    );
}