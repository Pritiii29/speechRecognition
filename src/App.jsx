import React, { useEffect } from "react";
import "./App.css";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
const App = () => {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  useEffect(() => {
    SpeechRecognition.startListening({ continuous: true });
  }, []);

  if(!browserSupportsSpeechRecognition) {
    return <span>Your browser does not support speech recognition.</span>
  }
  return (
    <>
    <div className="container">
      <h2>Speech to text converter</h2>
      <p>A React hook that converts speech from the microphone to text and makes it available to your react components.</p>
      
      <div className="main-container">
        {transcript}
      </div>
      <div className="btn-style">
        {/* <p>Microphone: {listening ? "On" : "Off"}</p> */}
        <button onClick={() => SpeechRecognition.startListening({ continuous: true })}>Start</button>
        <button onClick={SpeechRecognition.stopListening}>Stop</button>
        <button onClick={resetTranscript}>Reset</button>
      </div>
    </div>
    </>
  )
};

export default App;