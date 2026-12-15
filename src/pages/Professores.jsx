import './Professores.css'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import reactLogo from '../assets/react.svg'
import Botao from '../components/Botao'
import CampoTexto from '../components/CampoTexto'
import CartaoIndicador from '../components/CartaoIndicador'
import PaginaLayout from '../components/PaginaLayout'
import NovoProfessor from './NovoProfessor'
import EditarProfessor from './EditarProfessor'


function Professores() {

    const navegar = useNavigate()
      async function NovoProfessorPage() {         
         navegar('/NovoProfessor')    
      }

      async function ExcluirProfessor(id) {    
        const confirmar = window.confirm('Deseja mesmo excluir o Fisioterapeuta?')
        const { error } = await supabase            
                    .from('professores')            
                    .delete()            
                    .eq('id', id)

                if (!confirmar) {        
               // Selecionou não            
               alert(confirmar)            
               return
        }
      
        if (error) {            
            alert('Erro ao excluir Fisioterapeuta: ' + error.message)        
        } else {            
            alert('Fisioterapeuta excluído com sucesso!')            
            // Atualiza a lista de professores           
            setProfessores(professores.filter(professor => professor.id !== id))        
            }
    
    }
    
    const [professores, setProfessores] = useState([])
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {


        async function buscarProfessores() {
            const { data, error } = await supabase
            .from('professores')
            .select('*')
            .order('nome')

            if (error) {
                alert('Erro ao consultar fisioterapeuta: ' + error.message)
            } else {
                setProfessores(data)
            }

            setCarregando(false)
        }
        buscarProfessores()
    }, [])

    function EditarProfessorPage(id) { 
        navegar( `/EditarProfessor/${id}`)    
    }

    



return (
<PaginaLayout>
    <div className="pagina-professores">
      <div className="cabecalho-professores">
        <h1>Fisioterapeuta cadastrados</h1>
        
        <button className="botao-novo-professor" onClick={NovoProfessorPage}>
                                Novo Fisioterapeuta
                            </button>


    </div>

    <table className="tabela-professores">
      <thead>
        <tr>
            <th>Fisioterapeuta</th>
            <th>Horario de Atendimento</th>
            <th>Ações</th>
        </tr>
      </thead>

                        <tbody>

                             {carregando? (
                                        <tr>
                                            <td colspan="3">
                                                Carregando Fisioterapeuta...
                                            </td>
                                        </tr>
                                    ): professores.length === 0? (
                                        <tr>
                                            <td colspan="3">
                                                Nenhum Fisioterapeuta cadastrado
                                            </td>
                                        </tr>
                                    ) : (

                                        professores.map((professor) => (
                                            <tr key={professor.id}>
                                                <td>{professor.nome}</td>
                                                <td>{professor.email}</td>
                                                
                                                <td>
                                                <button className="botao-acao"
                                                onClick={() => EditarProfessorPage(professor.id)}>
                                                Editar
                                                </button>
                                                <button className="botao-acao botao-excluir"
                                                onClick={() => ExcluirProfessor(professor.id)}>
                                                Excluir
                                                </button>

                                                </td>
                                            </tr>
                                      ))    
                                    )}
                                </tbody>
                    </table>
            </div>
</PaginaLayout>
                                                                            
     )

  }

  
export default Professores