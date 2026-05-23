import { useRef } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Form,
  ContainerInputs,
  Input,
  InputLabel,
} from "./styles";

import TopBackground from "../../components/TopBackground";
import Button from "../../components/Button";
import MainTitle from "../../components/Title";

function Home() {
  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  const navigate = useNavigate();

  async function registerNewUser() {
    const data = await api.post("/usuarios", {
      email: inputEmail.current.value,
      age: parseInt(inputAge.current.value),
      name: inputName.current.value,
    });
    console.log(data);
  }

  return (
    <Container>
      <TopBackground />

      <Form>
        <MainTitle>Cadastro de Usuários</MainTitle>

        <ContainerInputs>
          <div>
            <InputLabel>
              Nome<span> *</span>
            </InputLabel>
            <Input type="text" placeholder="Nome do Usuário" ref={inputName} />
          </div>

          <div>
            <InputLabel>
              Idade<span> *</span>
            </InputLabel>
            <Input
              type="number"
              placeholder="Idade do Usuário"
              ref={inputAge}
            />
          </div>
        </ContainerInputs>

        <div style={{ width: "100%" }}>
          <InputLabel>
            E-mail<span> *</span>
          </InputLabel>
          <Input type="text" placeholder="E-mail do usuário" ref={inputEmail} />
        </div>

        <Button type="button" onClick={registerNewUser} theme="primary">
          Cadastrar Usuário
        </Button>
      </Form>
      <Button type="button" onClick={() => navigate("/lista-de-usuarios")}>
        Ver Lista de Usuários
      </Button>
    </Container>
  );
}

export default Home;
