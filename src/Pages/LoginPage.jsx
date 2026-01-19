import { Icon, TrashIcon } from "lucide-react";

export default function LoginPage() {
  const users = [
    {
      id: "jfd09138hrj1",
      name: "Henry",
      age: 35,
      email: "henry98@gmail.com",
    },
    {
      id: "4728t8294ht",
      name: "Kaisa",
      age: 29,
      email: "kaisa29@gmail.com",
    },
    {
      id: "834hrt9123hr1",
      name: "Godofredo",
      age: 65,
      email: "milhomem@gmail.com",
    },
  ];

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuário</h1>
        <input placeholder="Nome" name="nome" type="text" />
        <input placeholder="Idade" name="idade" type="number" />
        <input placeholder="E-mail" name="email" type="text" />
        <button>Cadastrar</button>
      </form>

      {users.map((user) => (
        <div className="card">
          <div>
            <p>nome: {user.name}</p>
            <p>idade: {user.age}</p>
            <p>email: {user.email}</p>
          </div>
          <button>
            <TrashIcon />
          </button>
        </div>
      ))}
    </div>
  );
}
