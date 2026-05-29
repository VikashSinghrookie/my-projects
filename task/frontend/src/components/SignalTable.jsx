import React from "react";

function SignalTable({ signals }) {
    if (signals.length === 0) {
        return (
            <div className="empty-box">
                No signals found
            </div>
        );
    }

    return (
        <div className="table-card">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Symbol</th>
                        <th>Action</th>
                        <th>Price</th>
                        <th>Timestamp</th>
                    </tr>
                </thead>

                <tbody>
                    {signals.map((signal) => (
                        <tr key={signal.id}>
                            <td>{signal.id}</td>
                            <td>{signal.symbol}</td>
                            <td>
                                <span className={signal.action === "BUY" ? "buy" : "sell"} >
                                    {signal.action}
                                </span>
                            </td>
                            <td>${signal.price}</td>
                            <td>{signal.timestamp}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default SignalTable;