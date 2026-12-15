import LinhaProfessor from './LinhaProfessor'

function TabelaProfessores() {
    const Professores = [
        { id: 1, nome: 'Ana Souza', email:
        'ana@email.com', area: 'React A' },
        { id: 2, nome: 'Carlos Oliveira', email:
        'carlos@email.com', area: 'React B' },
        { id: 3, nome: 'Mariana Santos', email:
        'mariana@email.com', area: 'React A' }
    ]
    return (
        <table>
            <thead>
                <tr>
                    <th>Nome</th>
                    <th>E-mail</th>
                    <th>Àrea</th>
                </tr>
            </thead>

            <tbody>
                 {professores.map((professor) => (
                    <LinhaProfessor key={professor.id} professor={professor}/>
                 ))}
            </tbody>
        </table>
    )
} 

export default TabelaProfessores