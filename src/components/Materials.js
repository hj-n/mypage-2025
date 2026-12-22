import { readYaml } from "../helpers/read_yaml";
import { useEffect, useState } from "react";
import parse from 'html-react-parser';
import "./Materials.scss";

export default function Materials({ id }) {
  const [materials, setMaterials] = useState(null);
  useEffect(() => {
    readYaml(require(`../assets/${id}.yaml`)).then(setMaterials);
  }, [id]);
  if (!materials) return null;
  return (
    <div className="materialsWrapper">
      <div className="materials">{materials.intro}</div>
      {materials.contents.map(item => (
        <div className="materialContent" key={item.id}>
          <div className="materialTitle" id={item.id}>
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="materialLink">{item.title}</a>
            <span className="materialYear"> ({item.year})</span>
          </div>
          <div className="materialDescription">{parse(item.description)}</div>
        </div>
      ))}
    </div>
  );
}
