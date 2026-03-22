import React from "react";

export default function ProblemCard({
                                        taskText,
                                        answer,
                                        onChangeAnswer,
                                        onSubmitAnswer,
                                        answerInputRef,
                                    }) {
    return (
        <div className="card glass problemCard">
            <div className="problemHeader">
                <div className="problemTitle">Lös problemet nedan:</div>
            </div>

            <div className="problemBody">
                <p className="problemText">{taskText}</p>

                <div className="problemSpacer" aria-hidden="true" />

                <div className="equationCard">
                    <form className="equationBottom" onSubmit={onSubmitAnswer}>
                        <input
                            ref={answerInputRef}
                            className="answerInput answerInput--wide"
                            value={answer}
                            onChange={(e) => onChangeAnswer(e.target.value)}
                            placeholder="Skriv ditt svar…"
                            inputMode="decimal"
                            autoComplete="off"
                        />
                        <button type="submit" className="submitBtn">
                            Lämna in svar
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}