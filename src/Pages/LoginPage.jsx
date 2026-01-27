import { TrashIcon, UserPlus, Mail, Calendar, User } from "lucide-react";
import API from '../Services/api';
import { useEffect, useRef, useState } from "react";

export default function LoginPage() {
  const [users, setUsers] = useState([]);
  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  async function getUsers() {
    try {
      const dataUsers = await API.get('/users');
      setUsers(dataUsers.data);
    } catch (err) {
      console.log("Erro ao buscar!", err);
    }
  }

  async function CreateUsers() {
    try {
      const NewUsers = {
        name: inputName.current.value,
        age: parseInt(inputAge.current.value),
        email: inputEmail.current.value,
      };
      await API.post('/users', NewUsers);
      getUsers();
      inputName.current.value = '';
      inputAge.current.value = '';
      inputEmail.current.value = '';
    } catch (err) {
      console.log("Erro ao criar!", err);
    }
  }

  async function deleteUser(id) {
    try {
      await API.delete(`/users/${id}`);
      getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => { getUsers() }, []);

  return (
    <div className="app-viewport">
      <div className="main-content">
        <form className="admin-form">
          <div className="form-header">
            <h1>Cadastro de Usuário</h1>
          </div>
          <div className="input-box"><User className="icon" size={18} /><input className="inputs" placeholder="Nome" ref={inputName} type="text" /></div>
          <div className="input-box"><Calendar className="icon" size={18} /><input className="inputs" placeholder="Idade" ref={inputAge} type="number" /></div>
          <div className="input-box"><Mail className="icon" size={18} /><input className="inputs" placeholder="E-mail" ref={inputEmail} type="email" /></div>
          <button type="button" className="btt-cadastrar" onClick={CreateUsers}><UserPlus size={18} />Cadastrar</button>
        </form>

        <div className="users-list">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <div className="user-info">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <span className="user-badge">{user.age} anos</span>
              </div>
              <button className="delete-btn" onClick={() => deleteUser(user.id)}><TrashIcon size={20} /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}