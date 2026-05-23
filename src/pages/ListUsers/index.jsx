import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import TopBackground from "../../components/TopBackground";
import {
  Container,
  ContainerUsers,
  CardUsers,
  AvatarUsers,
  TrashIcon,
} from "./styles";

import Trash from "../../assets/trash.svg";
import MainTitle from "../../components/Title";

function ListUsers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getUsers() {
      const { data } = await api.get("/usuarios");
      setUsers(data);
    }
    getUsers();
  }, []);

  async function deleteUsers(id) {
    await api.delete(`/usuarios/${id}`)
    
    const updateUsers = users.filter(user => user.id !== id)
    setUsers(updateUsers)
  }

  return (
    <Container>
      <TopBackground /> 
      <MainTitle>Listagem de Usuários</MainTitle>
      <ContainerUsers>
        {users.map((user) => (
          <CardUsers key={user.id}>
            <AvatarUsers
              src={`https://robohash.org/${user.email}`}
              alt="avatar-usuario"
            />
            <div>
              <h3> {user.name} </h3>
              <p> {user.age} </p>
              <p> {user.email} </p>
            </div>
            <TrashIcon src={Trash} alt="logo-lixeira" onClick={() => deleteUsers(user.id)} />
          </CardUsers>
        ))}
      </ContainerUsers>
      <Button type="button" onClick={() => navigate('/')} >Voltar</Button>
    </Container>
  );
}

export default ListUsers;
