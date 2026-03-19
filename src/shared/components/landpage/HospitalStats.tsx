export const HospitalStats=()=>{
    return(
        <div className="flex items-center justify-start gap-8">
                    <p className="flex flex-col text-center">
                        <strong className="font-bold text-3xl cursor-pointer md:text-4xl">
                            479+
                        </strong>
                        <span className="text-sm text-gray-800 cursor-pointer md:text-sm">
                            Médicos Especialistas
                        </span>

                    </p>

                    <p className="flex flex-col text-center">
                        <strong className="font-bold text-3xl cursor-pointer md:text-4xl">
                            959+
                        </strong>
                        <span className="text-sm text-gray-800 cursor-pointer md:text-sm">
                            Pacientes Recuperados
                        </span>

                    </p>

                    <p className="flex flex-col text-center">
                        <strong className="font-bold text-3xl cursor-pointer md:text-4xl">
                            98%
                        </strong>
                        <span className="text-sm text-gray-800 cursor-pointer md:text-sm">
                            Pacientes Satisfeitos
                        </span>

                    </p>
                 </div>
                 
    )
}