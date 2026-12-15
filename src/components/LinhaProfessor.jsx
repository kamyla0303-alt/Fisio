function LinhaProfessor ({ nome, email,area }) {
    return (
        <tr>
            <td>{nome}</td>
            <td>{email}</td>
            <td>{area}</td>
        </tr>
    );
}
export default LinhaProfessor;