import React, { useState } from 'react';
import '../styles/audio.css';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import NavButtons from '../components/NavButtons';
import audio_files from '../images/audio_upload_file.png';
import audio from '../images/test_audio.mp3';


const steps = [
  {
    title: 'Upload file',
    description: 'Click the "Choose file" button to import a recording from your device.',
  },
  {
    title: 'Translate audio',
    description: 'Choose the original language and the language of translation. Edit the translation to another language.',
  },
  {
    title: 'Save the project',
    description: 'Click the download button to download the translated audio file.',
  },
];

function Audio() {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const { title, description } = steps[currentStep - 1];

  return (
    <div className="audio">
      <section className="audio_sect1">
        <div className="container-fluid">
          <div className="sect1_heading text-center">
            <h1>Translate Audio</h1>
          </div>
        </div>
      </section>
      <section className="audio_sect2">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="vid_sect2_div1">
                <Card>
                  <h2>How to translate audio</h2>
                  <ProgressBar step={currentStep} />
                  <div className="content-wrapper">
                    <NavButtons onPrev={handlePrev} onNext={handleNext} />
                    <div className="step-content">
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="audio_sect3">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="vid_sect3_div1">
                <div className="vid_sect3_div2">
                  <h1>Upload File</h1>
                  <div className="file">
                    <div className="file_upload">
                      <img src={audio_files} alt="file_type"></img>
                      <p>Click or Drag to Upload File </p>
                      <input type="file" id="file-input"></input>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="audio_sect4">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="vid_sect4_div1">
                <div className="vid_sect4_div2">
                  <div className="row">
                    <div className="col-lg-6 text-center my-4">
                      <h2>Original audio</h2>
                      <audio controls muted loop className="sect4_audio">
                        <source src={audio} type="audio/mp4" />
                        Your browser does not support the audio tag.
                      </audio>
                    </div>
                    <div className="col-lg-6 text-center my-4">
                      <h2>Translated audio</h2>
                      <audio controls muted loop className="sect4_audio">
                        <source src={audio} type="audio/mp4" />
                        Your browser does not support the audio tag.
                      </audio>
                    </div>
                  </div>
                </div>
                <div className="vid_sect4_lang text-center">
                  <h1>Select Language To Translate</h1>
                  <button>Select Language</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="audio_sect5 text-center">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <button className="audio_download_btn">Download</button>
            </div>
          </div>
        </div>
      </section>    
    </div>
  );
}

export default Audio;