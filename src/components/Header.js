import { readYaml } from '../helpers/read_yaml';
import { useState, useEffect } from 'react';

import "./Header.scss"


const Header = (props) => {
	/**
	 * The Header component.
	 * Renders the title (name) and the tabs for navigation
	 */

	const [info, setInfo] = useState({
		name: '',	email: '', scholar: '',
		twitter: '', github: '', cv: '',
	});

  const fetchInfo = async () => {
    const info = await readYaml(require("../assets/info.yaml"));
		setInfo(info);
  }

  useEffect(() => { fetchInfo(); }, []);


	return (
		<div>
			<h1><a href={"./"}>{info.name && `${info.name}, Ph.D.`}</a></h1>
			<div className="tabs">
				<div className='subtab'>
					<h2><a href={"./publications"}>[ Publications ]</a></h2>
					<h2><a href={info.cv} target="_blank" rel="noopener noreferrer">[ CV ]</a></h2>
					<h2><a href={`mailto:${info.email}`}>[ Email ]</a></h2>
					</div>
				<div className='subtab'>
					<h2><a href={info.scholar} target="_blank" rel="noopener noreferrer">[ Scholar ]</a></h2>
					<h2><a href={info.twitter} target="_blank" rel="noopener noreferrer">[ X ]</a></h2>
					<h2><a href={info.github} target="_blank" rel="noopener noreferrer">[ GitHub ]</a></h2>
				</div>
			</div>
			<hr className="headerRule" />
		</div>
	)
};

export default Header;
