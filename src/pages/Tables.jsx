import Background from '../assets/images/background/tables.jpeg'

const Tables = () => {

    return (
        <>
            <img src={Background} alt="Tables" className="w-full" />
            <div className="container">
                <h1 className="text-4xl font-subtitle mt-5">Find your table</h1>
                                   <form onSubmit={(e) => e.preventDefault()}>
                        <div className="flex mt-5">
                       
                            <input
                                id="loginEmail"
                                type="text"
                                placeholder="Search by Name..."
                                className="form-control ps-5"
                            />
                        </div>
                    </form>
                       
            </div>
            
      </>
    );
}

export default Tables;