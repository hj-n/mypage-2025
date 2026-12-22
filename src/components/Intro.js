import { useState, useEffect } from 'react';
import { readYaml } from '../helpers/read_yaml';
import parse from 'html-react-parser';
import './Intro.scss';

export default function Intro() {
  const [intro, setIntro] = useState(null);
  useEffect(() => {
    readYaml(require('../assets/intro.yaml')).then(setIntro);
  }, []);
  if (!intro) return null;
  const assets = process.env.PUBLIC_URL + '/assets/';
  return (
    <div className="introWrapper">
      <div className="introImageWrapper">
        <div>
          <div className="introImageLabel">Inside the lab:</div>
          <img className="introImage" src={assets + intro.file} alt="Hyeon Jeon" />
        </div>
        <div>
          <div className="introImageLabel">Outside the lab:</div>
          <img className="introImage" src={assets + intro.file_outside} alt="Hyeon Jeon playing guitar on stage" />
        </div>
      </div>
      <div className="intro">{parse(intro.intro)}</div>
    </div>
  );
}
