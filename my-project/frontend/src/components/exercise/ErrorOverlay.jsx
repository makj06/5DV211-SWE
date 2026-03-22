import React from "react";

export default function ErrorOverlay({ error, onRetry, onDashboard }) {
    return (
        <div className="loadingOverlay" role="alert">
            <div className="loadingCard glass">
                <div className="loadingTitle">Kunde inte ladda övningen</div>
                <div className="loadingSub">{error}</div>
                <div className="loadingActions">
                    <button type="button" className="submitBtn" onClick={onRetry}>
                        Försöka igen
                    </button>
                    <button type="button" className="backBtn" onClick={onDashboard}>
                        ← Startsida
                    </button>
                </div>
            </div>
        </div>
    );
}