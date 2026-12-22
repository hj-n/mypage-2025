import AcademicService from "./AcademicService";
import Intro from "./Intro";
import News from "./News";
import Title from "./subcomponents/Title";
import Publications from "./Publications";
import Materials from "./Materials";


const Main = (props) => {

	return (
		<div>
			<Intro/>
			<Title title="News"/>
			<News/>
			<Title title="Resources & Teaching Materials" />
			<Materials id="artifacts"/>
			{/* <Title title="Software & Datasets"/> */}
			{/* <Materials id="software"/> */}
			<Title title="Dissertation"/>
			<Publications property={"thesis"}/>
			<Title title="Featured Publications"/>
			<Publications property={"selected"}/>
			<a href="/publications">All publications</a>
			<AcademicService />
		</div>
	)
}

export default Main;