import TabForm from './components/TabForm'

const App = () => {
	return (
		<div className="flex flex-col bg-gray-900 text-gray-200 gap-2 text-center min-h-screen">
			<h2 className='text-2xl'>This will be the entry point of the application</h2>
            <div className="border border-amber-950">
                <TabForm />
            </div>
		</div>
	);
};

export default App;
