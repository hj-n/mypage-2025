import { readYaml } from '../helpers/read_yaml';
import { useEffect, useState } from 'react';

import "./Footer.scss";

const buildDate = process.env.REACT_APP_BUILD_DATE;
const lastUpdated = buildDate
  ? new Intl.DateTimeFormat('en-US', {
      year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Europe/Copenhagen',
    }).format(new Date(buildDate))
  : 'Development preview';

export default function Footer() {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    readYaml(require('../assets/info.yaml')).then(setInfo);
  }, []);
  if (!info) return null;
  return (
    <footer className="footer">
      <p>{info.name}, {info.role}</p>
      <p>{info.affiliation}</p>
      <p><a href={'mailto:' + info.email}>{info.email}</a></p>
      <p className="lastUpdated">Last updated: {lastUpdated}</p>
    </footer>
  );
}
