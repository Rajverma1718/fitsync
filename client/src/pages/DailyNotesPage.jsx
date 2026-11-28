import React from "react"
import DailyNotes from "../components/DailyNotes"

const DailyNotesPage = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        boxSizing: "border-box"
      }}
    >
      <DailyNotes />
    </div>
  )
}

export default DailyNotesPage