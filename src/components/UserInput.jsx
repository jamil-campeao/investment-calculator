import { useState } from 'react'

export default function UserInput({
    onChangeInitialInvestment,
    onChangeAnnualInvestment,
    onChangeExpectedReturn,
    onChangeDuration,
    initialInvestment,
    annualInvestment,
    expectedReturn,
    duration
}){
    return (
        <section id="user-input">
            <div className="input-group">
                <p>
                    <label>Initial Investment</label>
                    <input 
                        type="number" 
                        required 
                        onChange={(e) => onChangeInitialInvestment(e.target.value)}
                        value={initialInvestment}
                        />
                </p>

                <p>
                    <label>Annual Investment</label>
                    <input 
                        type="number" 
                        required 
                        onChange={(e) => onChangeAnnualInvestment(e.target.value)}
                        value={annualInvestment}
                        />
                </p>
            </div>

            <div className="input-group">
                <p>
                    <label>Expected Return</label>
                    <input 
                        type="number" 
                        required 
                        onChange={(e) => onChangeExpectedReturn(e.target.value)}
                        value={expectedReturn}
                        />
                </p>

                <p>
                    <label>Duration</label>
                    <input 
                        type="number" 
                        required 
                        onChange={(e) => onChangeDuration(e.target.value)}
                        value={duration}
                        />
                </p>
            </div>
        </section>
    )
}