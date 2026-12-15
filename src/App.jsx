import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Alunos from './pages/Alunos'
import RotaProtegida from './components/RotaProtegida' 
import { supabase } from './supabase' 
import { useState, useEffect  } from 'react'
import NovoAluno from './pages/NovoAluno'
import EditarAluno from './pages/EditarAluno'
import Professores from './pages/Professores'
import NovoProfessor from './pages/NovoProfessor'
import EditarProfessor from './pages/EditarProfessor'

  function App() {

      
    const [sessao, setSessao] = useState(null)    
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {        
      async function verificarSessao() {           
         const { data } = await supabase.auth.getSession()            
         setSessao(data.session)            
         setCarregando(false)
      }

       verificarSessao()        
       
       const { data } = supabase.auth.onAuthStateChange((evento, sessaoAtual) => {            
        setSessao(sessaoAtual)        
       })

      return () => {            
        data.subscription.unsubscribe()
      }

    },[])

     if (carregando) {        
      return <p>Carregando...</p>
     }

      <Route          
      path="/dashboard"          
      element={            
      <RotaProtegida sessao={sessao}>              
      <Dashboard />            
      </RotaProtegida>
      }
      />

    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/alunos" element={<Alunos />} />
          <Route path="/NovoAluno" element={<NovoAluno />} />
          <Route path= "/EditarAluno/:id" element={< EditarAluno />} />
          <Route path= "/Professores" element={< Professores />} />
          <Route path="/NovoProfessor" element={<NovoProfessor />} />
          <Route path= "/EditarProfessor/:id" element={< EditarProfessor />} />


        </Routes>
      </BrowserRouter>
  )
}

export default App
