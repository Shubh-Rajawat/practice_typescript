import { useContext, useEffect, useState } from "react";
import Button from "../button";
import { LanguageContext } from "@/context/LanguageContext";
import englishVersion from "@/assets/audio/consent/english.mp3";
import frenchVersion from "@/assets/audio/consent/french.mp3";
import kinyarwandaVersion from "@/assets/audio/consent/kinyarwanda.mp3";

const Speech = () => {
  const { translation } = useContext(LanguageContext);
  const [currentAudioURL, setCurrentAudioURL] = useState("");

  const handlePlay = (url: string) => {
    setCurrentAudioURL(url);
  };

  return (
    <div className="d-flex gap-2">
      {currentAudioURL ? (
        <div>
          <audio controls autoPlay>
            <source src={currentAudioURL} type="audio/mp3" />
            Your browser does not support the audio element.
          </audio>
        </div>
      ) : (
        <Button
          text={translation.read_loud}
          appearance="ghost"
          onClick={() =>
            handlePlay(
              translation.default === "english"
                ? englishVersion
                : translation.default === "french"
                ? frenchVersion
                : kinyarwandaVersion
            )
          }
        />
      )}
    </div>
  );
};

export default Speech;
