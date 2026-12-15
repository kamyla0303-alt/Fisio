import { useState } from 'react' 
import PaginaLayout from '../components/PaginaLayout' 
import './NovoProfessor.css' 
import { supabase } from '../supabase' 
import Botao from '../components/Botao'
import CampoTexto from '../components/CampoTexto'
import { useEffect  } from 'react'
import { useNavigate } from 'react-router-dom'


  function NovoProfessor() {    
    
    const [nome, setNome] = useState('')    
    const [email, setEmail] = useState('')  
    const navegar = useNavigate()
    function Voltar() { 
            navegar( '/professores')    
        }
    
    async function cadastrarProfessor(e) {      
        
        e.preventDefault()        
        if (nome === '' || email === '') {            
            alert('Preencha todos os campos!')            
            return        
            }        
             
               
            
            const { error } = await supabase            
             .from('professores')            
             .insert({                
                nome: nome,                
                email: email            
             })

              if (error) {            
                alert('Erro ao cadastrar fisioterapeuta: ' + error.message)        
            } else {            
                alert('fisioterapeuta cadastrado com sucesso!')            
                setNome('')            
                setEmail('')
                navegar('/Professores')
            }
        }

        
            
            return (        
            <PaginaLayout>            
                <div className="pagina-novo-professor">                
                    <h1>Novo Fisioterapeuta</h1>                
                    <form onSubmit={cadastrarProfessor}>                    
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
                            <label>Horario de atendimento</label>                        
    
                            <input                            
                                type="text"                            
                                value={email}                            
                                onChange={(e) => setEmail(e.target.value)}                            
                                placeholder="Digite o horario"                        
                            />                    
                        </div>                    
    
                        <button type="submit">                      
                            Cadastrar                    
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

export default NovoProfessor