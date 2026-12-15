import { useState } from 'react' 
import PaginaLayout from '../components/PaginaLayout' 
import './NovoAluno.css' 
import { supabase } from '../supabase' 
import Botao from '../components/Botao'
import CampoTexto from '../components/CampoTexto'
import { useEffect  } from 'react'
import { useNavigate } from 'react-router-dom'


  function NovoAluno() {    
    
    const [nome, setNome] = useState('')    
    const [email, setEmail] = useState('')  
    const navegar = useNavigate()
    function Voltar() { 
            navegar( '/alunos')    
        }
    
    async function cadastrarAluno(e) {      
        
        e.preventDefault()        
        if (nome === '' || email === '') {            
            alert('Preencha todos os campos!')            
            return        
            }        
             
               
            
            const { error } = await supabase            
             .from('alunos')            
             .insert({                
                nome: nome,                
                email: email            
             })

              if (error) {            
                alert('Erro ao cadastrar agendamento: ' + error.message)        
            } else {            
                alert('Agendamento cadastrado com sucesso!')            
                setNome('')            
                setEmail('')
                navegar('/Alunos')
            }
        }

        
            
            return (        
            <PaginaLayout>            
                <div className="pagina-novo-aluno">                
                    <h1>Novo Agendamento</h1>                
                    <form onSubmit={cadastrarAluno}>                    
                        <div className="campo-formulario">                        
                            <label>Nome completo</label>                        
                            <input                            
                            type="text"                            
                            value={nome}                            
                            onChange={(e) => setNome(e.target.value)}                            
                            placeholder="Digite o nome completo"                        
                            />

                        </div>                    

                        <div className="campo-formulario">                        
                            <label>Horario á preferir</label>                        
    
                            <input                            
                                type="cirurgia"                            
                                value={email}                            
                                onChange={(e) => setEmail(e.target.value)}                            
                                placeholder="Digite o procedimento"                        
                            />                    
                        </div>                    
    
                        <button type="submit">                      
                            Salvar                   
                        </button> 
                        
                        <button 
                            type="button"
                            className="botao-voltar"
                            onClick={Voltar}> 
                            Voltar 
                        </button>  
                   
        
                     </form>            
        
                </div>      
        
            </PaginaLayout>    
        ) 
    }

export default NovoAluno