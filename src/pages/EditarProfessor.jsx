import PaginaLayout from '../components/PaginaLayout' 
import './EditarProfessor.css' 
import { useState, useEffect } from 'react' 
import { useParams, useNavigate } from 'react-router-dom' 
import { supabase } from '../supabase'  
import './NovoProfessor.css'

function Professor() {   

    const navegar = useNavigate()

     const { id } = useParams()    
     
     const [nome, setNome] = useState('')    
     const [email, setEmail] = useState('')    
     
     useEffect(() => {        
            
            async function buscarProfessor() {            
                
                const { data, error } = await supabase                
                .from('professores')                
                .select('*')                
                .eq('id', id)                
                .single()            
                
                if (error) {                
                    alert('Erro ao consultar Fisioterapeuta: ' + error.message)            
                } else {                
                    setNome(data.nome)                
                    setEmail(data.email)            
                }            
        }
        buscarProfessor()    
    }, [id]) 
    
    async function atualizarProfessor(e) {        
        
        e.preventDefault()        
        
        if (nome === '' || email === '') {            
            alert('Preencha todos os campos!')            
            return        
    }

    const { error } = await supabase            
    .from('professores')            
    .update({                
        nome: nome,                
        email: email            
    })            
    .eq('id', id)        
    
    if (error) {            
        alert('Erro ao atualizar Fisioterapeuta: ' + error.message)        
    } else {            
        alert('Fisioterapeuta atualizado com sucesso!')            
        navegar('/Professores')        
    }    
}

function Voltar () { 
    navegar( '/Professores')    
}
    
    return (        
    <PaginaLayout>            
    
    <div className="pagina-editar-Professor">                
    
    <h1>Editar Fisioterapeuta</h1>             
    
    <form onSubmit={atualizarProfessor}>                    
    
    <div className="campo-formulario">                        
    
    <label>Nome completo</label>                        
    
    <input                            
    type="text"                            
    value={nome}                            
    onChange={(e) => setNome(e.target.value)}                        
    />                    
    
    </div>                    
    
    <div className="campo-formulario">                        

    <label>Horaio de plantão</label>
   
    <input                            
     type="text"                            
     value={email}                            
     onChange={(e) => setEmail(e.target.value)}                        
/>     

</div>  

<button onClick={Voltar}>
        Voltar
    </button>    

<button type="submit">                        
    Salvar alterações                    
    </button>

    

    </form> 

    </div>   

    </PaginaLayout>    
    ) 
} 
export default Professor