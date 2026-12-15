function FormularioAluno() {
    return (
        <form>
            <h2>Cadastro do Paciente</h2>

            <label>Nome</label>
            <input type="text" placeholder="Digite o nome" />
            
            <label>E-mail</label>
            <input type="email" placeholder="Digite o e-mail" />
            
            <label>Numero para contato</label>
            <input type="text" placeholder="Digite o  numero" />
            
            <button type="button">Salvar cadastro</button>
        </form>
    )
}
export default FormularioAluno