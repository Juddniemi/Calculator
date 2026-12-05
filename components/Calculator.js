

import { useState } from "react";

export default function Calculator() {
    const [display, setDisplay] = useState("");

    function handleClick(value) {
        setDisplay(display + value);
    }

    function calculate() {
        try {
            const result = eval(display);
            setDisplay(String(result));
        } catch {
            setDisplay("Error");
        }
    }

    function clear() {
        setDisplay("");
    }

    return (
        <div style={{
            width: "300px",
            margin: "50px auto",
            padding: "20px",
            border: "1px solid gray",
            borderRadius: "10px",
            textAlign: "center"
        }}>

            <h2>Calculator</h2>

            <input
                type="text"
                value={display}
                readOnly
                data-cy="display"
                style={{
                    width: "100%",
                    height: "45px",
                    marginBottom: "15px",
                    fontSize: "22px",
                    textAlign: "right"
                }}
            />

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "8px"
            }}>

                {["7", "8", "9", "/",
                "4", "5", "6", "*",
                "1", "2", "3", "-",
                "0", "E", "C", "=",
                "+"].map((value) => (

                    <button
                        key={value}
                        data-cy={`button-${value}`}
                        onClick={() => {
                            if (value === "C") {
                                clear();
                            } else if (value === "=") {
                                calculate();
                            } else {
                                handleClick(value);
                            }
                        }}
                        style={{
                            height: "50px",
                            fontSize: "20px",
                            cursor: "pointer"
                        }}
                    >
                        {value}
                    </button>

                ))}

            </div>
        </div>
    );
}
