import { Link } from 'react-router-dom'
import './Home.css'

const exercises = [
  { id: 1, title: 'useState — Usuário', description: 'Objeto de usuário gerenciado com useState. Botões para incrementar e decrementar a idade.' },
  { id: 2, title: 'useReducer — Usuário', description: 'Mesmo componente do exercício anterior, agora com useReducer.' },
  { id: 3, title: 'Lista de Usuários', description: 'Formulário para inserir nome e idade. Lista de usuários com controle de idade por useReducer.' },
  { id: 4, title: 'Lista com Exclusão', description: 'Igual ao exercício 3, com botão adicional para excluir o usuário.' },
  { id: 5, title: 'To Do List', description: 'useState para o input e useReducer para a lista. Inclui adição e exclusão de tarefas.' },
  { id: 6, title: 'To Do List — Conclusão', description: 'Igual ao exercício 5 com botão para riscar a tarefa cumprida. Usa estilos condicionais.' },
  { id: 7, title: 'Fatorial com useMemo', description: 'Input de número, cálculo de fatorial memoizado com useMemo.' },
  { id: 8, title: 'Filtro por Início (Nomes)', description: '100 nomes gerados com Faker. Filtra nomes que iniciam pelos caracteres digitados.' },
  { id: 9, title: 'Filtro por Contém (Nomes)', description: '100 nomes gerados com Faker. Filtra nomes que contêm os caracteres digitados.' },
  { id: 10, title: 'Filtro por Início (Nome + Cargo)', description: 'Faker com nome completo e cargo. Filtra nome OU cargo por caracteres iniciais.' },
  { id: 11, title: 'Filtro por Contém (Nome + Cargo)', description: 'Faker com nome completo e cargo. Filtra nome OU cargo por conteúdo.' },
  { id: 12, title: 'IBGE — UF e Municípios', description: 'Dois dropdowns: UF e municípios. Dados da API do IBGE com useEffect e useState.' },
  { id: 13, title: 'IBGE — UF + Lista', description: 'Um dropdown de UF e a lista de municípios abaixo. API do IBGE.' },
  { id: 14, title: 'IBGE — Filtro por Início', description: 'Dropdown de UF e input para filtrar municípios que iniciam pelos caracteres digitados.' },
  { id: 15, title: 'IBGE — Filtro por Contém', description: 'Dropdown de UF e input para filtrar municípios que contêm os caracteres digitados.' },
  { id: 16, title: 'Ranking de Nomes por Década', description: 'Input de uma década (ex: 1950) e exibição do ranking de frequência de nomes brasileiros.' },
]

function Home() {
  return (
    <div className="home">
      <div className="home-header">
        <h1>Exercícios React · DR4 TP2</h1>
        <p>Hooks: useState · useReducer · useMemo · useEffect</p>
      </div>
      <div className="exercises-grid">
        {exercises.map((ex) => (
          <Link key={ex.id} to={`/exercicio-${ex.id}`} className="exercise-card">
            <span className="exercise-number">Exercício {ex.id}</span>
            <h3 className="exercise-title">{ex.title}</h3>
            <p className="exercise-description">{ex.description}</p>
            <span className="exercise-cta">Ver exercício →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home
