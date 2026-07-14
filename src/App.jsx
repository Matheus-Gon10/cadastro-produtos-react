import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [produtos, setProdutos] = useState([]);

  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");


  function carregarProdutos() {

    fetch("http://localhost:3001/produtos")

      .then(res => {

        if (!res.ok) {
          throw new Error("Erro ao buscar produtos");
        }

        return res.json();

      })

      .then(dados => {

        console.log("Produtos:", dados);

        setProdutos(dados);

      })

      .catch(erro => {

        console.log("Erro:", erro);

      });

  }



  useEffect(() => {

    carregarProdutos();

  }, []);




  function cadastrarProduto(e) {

    e.preventDefault();


    if (!nome || !categoria || !preco || !quantidade) {

      alert("Preencha todos os campos");

      return;

    }



    fetch("http://localhost:3001/produtos", {

      method: "POST",

      headers: {

        "Content-Type": "application/json"

      },


      body: JSON.stringify({

        nome,

        categoria,

        preco: Number(preco),

        quantidade: Number(quantidade)

      })

    })


    .then(res => {

      if (!res.ok) {

        throw new Error("Erro ao cadastrar");

      }


      return res.json();

    })


    .then(produto => {


      console.log("Cadastrado:", produto);


      setNome("");

      setCategoria("");

      setPreco("");

      setQuantidade("");


      carregarProdutos();


    })


    .catch(erro => {


      console.log("Erro cadastro:", erro);


    });


  }





  function excluirProduto(id) {


    fetch(`http://localhost:3001/produtos/${id}`, {

      method:"DELETE"

    })


    .then(res => res.json())


    .then(() => {


      carregarProdutos();


    })


    .catch(erro => {


      console.log("Erro ao excluir:", erro);


    });


  }




  return (

    <div className="container">


      <h1>
        Cadastro de Produtos
      </h1>



      <form onSubmit={cadastrarProduto}>


        <input

          type="text"

          placeholder="Nome do produto"

          value={nome}

          onChange={(e)=>setNome(e.target.value)}

        />



        <input

          type="text"

          placeholder="Categoria"

          value={categoria}

          onChange={(e)=>setCategoria(e.target.value)}

        />



        <input

          type="number"

          min="0"

          placeholder="Preço"

          value={preco}

          onChange={(e)=>setPreco(e.target.value)}

        />



        <input

          type="number"

          min="0"

          placeholder="Quantidade"

          value={quantidade}

          onChange={(e)=>setQuantidade(e.target.value)}

        />



        <button type="submit">

          Cadastrar

        </button>


      </form>




      <h2>

        Produtos cadastrados ({produtos.length})

      </h2>




      {

        produtos.length === 0 ?


        (

          <p>
            Nenhum produto cadastrado.
          </p>

        )


        :


        (

          produtos.map(produto => (


            <div

              key={produto.id}

              className="produto"

            >


              <h3>

                {produto.nome}

              </h3>



              <p>

                <strong>
                  Categoria:
                </strong>

                {" "}

                {produto.categoria}

              </p>




              <p>

                <strong>
                  Preço:
                </strong>

                {" "}

                {Number(produto.preco).toLocaleString(
                  "pt-BR",
                  {
                    style:"currency",
                    currency:"BRL"
                  }
                )}

              </p>




              <p>

                <strong>
                  Quantidade:
                </strong>

                {" "}

                {produto.quantidade}

              </p>




              <button

                onClick={()=>excluirProduto(produto.id)}

              >

                Excluir

              </button>



            </div>


          ))

        )


      }



    </div>

  );

}


export default App;