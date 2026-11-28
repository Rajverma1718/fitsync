import React from "react"

import DailySteps from "../components/DailySteps"


const DailyStepsPage = () => {

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        boxSizing: "border-box"
      }}
    >
      <DailySteps />
    </div>
  )
}


export default DailyStepsPage