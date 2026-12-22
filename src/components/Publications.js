import { useState, useEffect } from 'react';
import { readYaml } from '../helpers/read_yaml';
import Pub from './subcomponents/Pub';

let catalog;
export function usePublications() {
  const [state, setState] = useState({ papers: [], loading: true });
  useEffect(() => {
    let active = true;
    if (!catalog) {
      catalog = readYaml(require('../assets/pubList.yaml')).then(entries =>
        Promise.all(entries.sort((a, b) => b.time - a.time).map(async entry => {
          const info = await readYaml(require(`../assets/pubs/${entry.key}.yaml`));
          return {
            ...entry, ...info,
            year: entry.year || 2000 + Math.floor(entry.time / 100),
            plainTitle: info.title.replace(/<[^>]+>/g, ''),
          };
        }))
      );
    }
    catalog.then(papers => {
      if (active) setState({ papers, loading: false });
    }).catch(() => {
      catalog = null;
      if (active) setState({ papers: [], loading: false, error: true });
    });
    return () => { active = false; };
  }, []);
  return state;
}

export default function Publications({ property }) {
  const { papers, error } = usePublications();
  if (error) return <p>Could not load publications. Please refresh the page.</p>;
  return papers.filter(p => p.property.includes(property)).map(p => <Pub paper={p} key={p.key} />);
}
